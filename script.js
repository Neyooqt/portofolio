/* ==========================================================================
   Aziz Nurhidayat — Portfolio Script
   Pure Vanilla JS · Zero Dependencies · GitHub Pages Ready
   ========================================================================== */

'use strict';

/**
 * KONFIGURASI PROFIL & PROYEK (MUDAH DIEDIT)
 * --------------------------------------------------------------------------
 * Ganti email, tautan GitHub, LinkedIn, serta URL repository/demo di bawah ini
 * sebelum melakukan deploy ke GitHub Pages.
 */
const PORTFOLIO_CONFIG = {
  email: 'aziz.nurhidayat@example.com',
  githubUrl: '#',   // contoh: 'https://github.com/username-kamu'
  linkedinUrl: '#', // contoh: 'https://linkedin.com/in/username-kamu'
  projects: [
    {
      id: 'cloud-flask-mariadb-termux',
      index: '01',
      title: 'Pengembangan Server Cloud Mandiri Menggunakan Flask dan MariaDB di Lingkungan Termux',
      category: 'Server & Cloud',
      description:
        'Membangun server cloud pribadi mandiri berbasis Python Flask dan basis data MariaDB yang berjalan di lingkungan Termux.',
      focus:
        'Perancangan arsitektur layanan self-hosted di lingkungan Termux, integrasi aplikasi web berbasis Python Flask dengan basis data MariaDB, serta pengelolaan layanan melalui antarmuka Linux CLI.',
      tools: ['Python', 'Flask', 'MariaDB', 'Termux', 'Linux CLI'],
      githubUrl: '#',
      demoUrl: '#',
      illustration: 'server'
    },
    {
      id: 'sarana-sekolah-smpn2-babakan-cikao',
      index: '02',
      title: 'Pengembangan dan Pengadaan Sarana Sekolah Berbasis Teknologi di SMP Negeri 2 Babakan Cikao',
      category: 'Implementasi Teknologi',
      description:
        'Inisiatif pengembangan serta pengadaan fasilitas pendukung berbasis teknologi untuk menunjang kegiatan belajar di SMP Negeri 2 Babakan Cikao.',
      focus:
        'Perencanaan kebutuhan sistem, penyiapan infrastruktur teknologi pendukung kegiatan belajar, serta koordinasi implementasi langsung di lingkungan sekolah SMP Negeri 2 Babakan Cikao.',
      tools: ['Infrastruktur Teknologi', 'Perencanaan Sistem', 'Implementasi Lapangan'],
      githubUrl: '#',
      demoUrl: '#',
      illustration: 'school'
    },
    {
      id: 'iot-keamanan-motor-esp8266',
      index: '03',
      title: 'Sistem Keamanan Motor Berbasis IoT | ESP8266 + Vibration Sensor',
      category: 'IoT & Embedded',
      description:
        'Prototipe sistem keamanan kendaraan bermotor berbasis IoT yang mendeteksi getaran mencurigakan menggunakan mikrokontroler ESP8266 dan sensor getar.',
      focus:
        'Integrasi mikrokontroler ESP8266 dengan sensor getar (vibration sensor), pembacaan pemicu getaran untuk deteksi dini aktivitas mencurigakan pada kendaraan bermotor, serta perancangan konsep sistem tertanam berbasis IoT.',
      tools: ['ESP8266', 'Vibration Sensor', 'IoT', 'Embedded Systems'],
      githubUrl: '#',
      demoUrl: '#',
      illustration: 'iot'
    }
  ]
};

/**
 * Ilustrasi vektor teknis minimalis (inline SVG) per domain proyek.
 * Tidak menggunakan gambar placeholder eksternal agar cepat & selalu tajam.
 */
function getProjectIllustration(type) {
  const svgs = {
    server: `
      <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="srvStroke" x1="90" y1="40" x2="310" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#22d3ee"/>
            <stop offset="100%" stop-color="#3b82f6"/>
          </linearGradient>
        </defs>
        <path d="M24 176 H376" stroke="currentColor" stroke-opacity="0.08"/>
        <path d="M24 52 H376" stroke="currentColor" stroke-opacity="0.06" stroke-dasharray="4 6"/>
        <!-- Connection traces -->
        <path d="M126 112 H166 M234 112 H274" stroke="url(#srvStroke)" stroke-width="1.6" stroke-dasharray="4 4"/>
        <!-- Left Terminal Node (Termux / CLI) -->
        <rect x="44" y="76" width="82" height="72" rx="12" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
        <circle cx="58" cy="90" r="2.6" fill="#22d3ee" fill-opacity="0.8"/>
        <circle cx="67" cy="90" r="2.6" fill="#3b82f6" fill-opacity="0.6"/>
        <path d="M58 110 L66 116 L58 122" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 122 H92" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M58 133 H104" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Center App Node (Flask Server) -->
        <rect x="166" y="62" width="68" height="100" rx="14" fill="currentColor" fill-opacity="0.06" stroke="url(#srvStroke)" stroke-width="1.5"/>
        <rect x="178" y="78" width="44" height="16" rx="5" fill="#22d3ee" fill-opacity="0.16" stroke="#22d3ee" stroke-opacity="0.45"/>
        <circle cx="187" cy="86" r="2.3" fill="#34d399"/>
        <rect x="178" y="104" width="44" height="16" rx="5" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-opacity="0.4"/>
        <circle cx="187" cy="112" r="2.3" fill="#22d3ee"/>
        <rect x="178" y="130" width="44" height="16" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22"/>
        <circle cx="187" cy="138" r="2.3" fill="#818cf8"/>
        <!-- Right Database Cylinder (MariaDB) -->
        <g transform="translate(274,76)">
          <ellipse cx="41" cy="14" rx="34" ry="11" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-opacity="0.65" stroke-width="1.3"/>
          <path d="M7 14 V58 C7 64 22 69 41 69 C60 69 75 64 75 58 V14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.2"/>
          <path d="M7 36 C7 42 22 47 41 47 C60 47 75 42 75 36" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="1.2"/>
        </g>
        <!-- Subtle top cloud arc -->
        <path d="M168 42 C168 33 176 28 184 29 C189 21 206 20 212 29 C221 28 228 34 228 42" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="1.4" stroke-linecap="round"/>
        <text x="85" y="164" text-anchor="middle" fill="currentColor" fill-opacity="0.5" font-family="JetBrains Mono, monospace" font-size="9">TERMUX</text>
        <text x="200" y="182" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-family="JetBrains Mono, monospace" font-size="9">FLASK</text>
        <text x="315" y="164" text-anchor="middle" fill="currentColor" fill-opacity="0.5" font-family="JetBrains Mono, monospace" font-size="9">MARIADB</text>
      </svg>
    `,
    school: `
      <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="schStroke" x1="60" y1="30" x2="340" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="100%" stop-color="#22d3ee"/>
          </linearGradient>
        </defs>
        <path d="M28 178 H372" stroke="currentColor" stroke-opacity="0.08"/>
        <!-- Network links -->
        <path d="M200 72 L106 138 M200 72 L200 138 M200 72 L294 138" stroke="url(#schStroke)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <!-- Top Hub / Infrastructure Core -->
        <rect x="148" y="34" width="104" height="44" rx="13" fill="currentColor" fill-opacity="0.06" stroke="url(#schStroke)" stroke-width="1.5"/>
        <circle cx="170" cy="56" r="4" fill="#22d3ee"/>
        <path d="M184 52 H234 M184 60 H218" stroke="currentColor" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Bottom Facility Nodes -->
        <g transform="translate(66,126)">
          <rect width="80" height="50" rx="12" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.24" stroke-width="1.2"/>
          <rect x="16" y="12" width="48" height="22" rx="4" stroke="#3b82f6" stroke-opacity="0.65" stroke-width="1.3"/>
          <path d="M28 38 H52" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <g transform="translate(160,126)">
          <rect width="80" height="50" rx="12" fill="currentColor" fill-opacity="0.05" stroke="#22d3ee" stroke-opacity="0.45" stroke-width="1.3"/>
          <path d="M40 16 L58 24 L40 32 L22 24 Z" fill="#22d3ee" fill-opacity="0.16" stroke="#22d3ee" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M30 28 V36 C30 38 50 38 50 36 V28" stroke="#22d3ee" stroke-opacity="0.7" stroke-width="1.2"/>
        </g>
        <g transform="translate(254,126)">
          <rect width="80" height="50" rx="12" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.24" stroke-width="1.2"/>
          <circle cx="40" cy="25" r="10" stroke="#818cf8" stroke-opacity="0.7" stroke-width="1.3"/>
          <path d="M35 25 L39 29 L46 21" stroke="#34d399" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <!-- Node joints -->
        <circle cx="200" cy="78" r="3.5" fill="#22d3ee"/>
        <circle cx="106" cy="126" r="3" fill="#3b82f6"/>
        <circle cx="200" cy="126" r="3" fill="#22d3ee"/>
        <circle cx="294" cy="126" r="3" fill="#818cf8"/>
        <text x="200" y="196" text-anchor="middle" fill="currentColor" fill-opacity="0.52" font-family="JetBrains Mono, monospace" font-size="9">INFRASTRUKTUR TEKNOLOGI</text>
      </svg>
    `,
    iot: `
      <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="iotStroke" x1="120" y1="40" x2="280" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#818cf8"/>
            <stop offset="100%" stop-color="#22d3ee"/>
          </linearGradient>
        </defs>
        <!-- Concentric Vibration / RF Sensor Rings -->
        <circle cx="200" cy="112" r="92" stroke="#22d3ee" stroke-opacity="0.12" stroke-width="1.2" stroke-dasharray="5 6"/>
        <circle cx="200" cy="112" r="70" stroke="#818cf8" stroke-opacity="0.24" stroke-width="1.3"/>
        <circle cx="200" cy="112" r="50" stroke="#22d3ee" stroke-opacity="0.34" stroke-width="1.3"/>
        <!-- Microcontroller Pins -->
        <g stroke="currentColor" stroke-opacity="0.38" stroke-width="2" stroke-linecap="round">
          <path d="M182 68 V77 M194 68 V77 M206 68 V77 M218 68 V77"/>
          <path d="M182 147 V156 M194 147 V156 M206 147 V156 M218 147 V156"/>
          <path d="M156 94 H165 M156 106 H165 M156 118 H165 M156 130 H165"/>
          <path d="M235 94 H244 M235 106 H244 M235 118 H244 M235 130 H244"/>
        </g>
        <!-- ESP8266 Core Chip -->
        <rect x="165" y="77" width="70" height="70" rx="14" fill="currentColor" fill-opacity="0.08" stroke="url(#iotStroke)" stroke-width="1.7"/>
        <rect x="179" y="91" width="42" height="42" rx="8" fill="#22d3ee" fill-opacity="0.12" stroke="#22d3ee" stroke-opacity="0.45"/>
        <!-- Wi-Fi / IoT Arc inside chip -->
        <path d="M190 111 C196 105 204 105 210 111" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M194 116 C197.5 112.5 202.5 112.5 206 116" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="200" cy="121" r="2" fill="#34d399"/>
        <!-- Side Vibration Waveforms -->
        <path d="M44 112 H64 L72 96 L82 128 L92 102 L100 112 H116" stroke="#22d3ee" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M284 112 H300 L308 100 L318 124 L328 96 L336 112 H356" stroke="#818cf8" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="200" y="196" text-anchor="middle" fill="currentColor" fill-opacity="0.58" font-family="JetBrains Mono, monospace" font-size="9">ESP8266 · VIBRATION SENSOR</text>
      </svg>
    `
  };

  return svgs[type] || svgs.server;
}

/* ==========================================================================
   DOM Helpers & State
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastTimer = null;
let lastFocusedElement = null;
let activeFilter = 'Semua';

const elements = {
  html: document.documentElement,
  metaTheme: document.getElementById('meta-theme-color'),
  header: document.getElementById('site-header'),
  themeToggle: document.getElementById('theme-toggle'),
  desktopNavIndicator: document.getElementById('desktop-nav-indicator'),
  desktopNavLinks: Array.from(document.querySelectorAll('.desktop-nav .nav-link')),
  mobileNavIndicator: document.getElementById('mobile-nav-indicator'),
  mobileNavLinks: Array.from(document.querySelectorAll('.mobile-dock .dock-link')),
  sections: Array.from(document.querySelectorAll('main .section-target')),
  filterBar: document.getElementById('project-filters'),
  filterIndicator: document.getElementById('filter-indicator'),
  filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  projectsGrid: document.getElementById('projects-grid'),
  modal: document.getElementById('project-modal'),
  modalClose: document.getElementById('modal-close-btn'),
  modalCategory: document.getElementById('modal-category'),
  modalVisual: document.getElementById('modal-visual'),
  modalTitle: document.getElementById('modal-title'),
  modalDesc: document.getElementById('modal-description'),
  modalFocus: document.getElementById('modal-focus'),
  modalTools: document.getElementById('modal-tools'),
  modalGithub: document.getElementById('modal-github-link'),
  modalDemo: document.getElementById('modal-demo-link'),
  copyEmailBtn: document.getElementById('copy-email-btn'),
  copyEmailLabel: document.getElementById('copy-email-label'),
  emailText: document.getElementById('contact-email-text'),
  mailtoLink: document.getElementById('mailto-link'),
  socialGithub: document.getElementById('social-github'),
  socialLinkedin: document.getElementById('social-linkedin'),
  toast: document.getElementById('glass-toast'),
  toastMessage: document.getElementById('toast-message'),
  toastIcon: document.getElementById('toast-icon'),
  footerYear: document.getElementById('footer-year')
};

/* ==========================================================================
   Toast Notification
   ========================================================================== */
function showToast(message, variant = 'success') {
  if (!elements.toast || !elements.toastMessage) return;

  elements.toastMessage.textContent = message;
  elements.toast.classList.toggle('is-info', variant === 'info');

  if (elements.toastIcon) {
    elements.toastIcon.innerHTML =
      variant === 'info'
        ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>'
        : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  }

  elements.toast.classList.add('is-visible');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove('is-visible');
  }, 3000);
}

/* ==========================================================================
   Profile Hydration & Placeholder Link Handling
   ========================================================================== */
function hydrateProfileConfig() {
  if (elements.footerYear) {
    elements.footerYear.textContent = String(new Date().getFullYear());
  }

  if (elements.emailText) {
    elements.emailText.textContent = PORTFOLIO_CONFIG.email;
  }

  if (elements.mailtoLink) {
    elements.mailtoLink.setAttribute('href', `mailto:${PORTFOLIO_CONFIG.email}`);
  }

  if (elements.socialGithub) {
    configureExternalLink(elements.socialGithub, PORTFOLIO_CONFIG.githubUrl, 'GitHub');
  }

  if (elements.socialLinkedin) {
    configureExternalLink(elements.socialLinkedin, PORTFOLIO_CONFIG.linkedinUrl, 'LinkedIn');
  }
}

function configureExternalLink(anchorEl, url, label) {
  const isPlaceholder = !url || url === '#';
  anchorEl.setAttribute('href', isPlaceholder ? '#' : url);
  anchorEl.setAttribute('data-placeholder-label', label);

  const handleEl = anchorEl.querySelector('.social-handle');
  if (handleEl) {
    handleEl.textContent = isPlaceholder
      ? 'Placeholder · #'
      : url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  if (isPlaceholder) {
    anchorEl.removeAttribute('target');
    anchorEl.removeAttribute('rel');
  } else {
    anchorEl.setAttribute('target', '_blank');
    anchorEl.setAttribute('rel', 'noopener noreferrer');
  }
}

function handlePlaceholderClick(event) {
  const link = event.target.closest('a[href="#"]');
  if (!link) return;
  const label = link.getAttribute('data-placeholder-label');
  if (!label) return;
  event.preventDefault();
  showToast(`Tautan ${label} masih placeholder — edit di script.js`, 'info');
}

/* ==========================================================================
   Theme Toggle (Dark / Light Liquid Glass)
   ========================================================================== */
function updateThemeButtonA11y(theme) {
  if (!elements.themeToggle) return;
  const nextLabel = theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap';
  elements.themeToggle.setAttribute('aria-label', nextLabel);
  elements.themeToggle.setAttribute('title', nextLabel);
}

function applyTheme(theme) {
  elements.html.setAttribute('data-theme', theme);
  if (elements.metaTheme) {
    elements.metaTheme.setAttribute('content', theme === 'light' ? '#eef4fb' : '#04070f');
  }
  updateThemeButtonA11y(theme);
  try {
    localStorage.setItem('an-portfolio-theme', theme);
  } catch (e) {
    /* ignore storage errors in restricted contexts */
  }
}

function initThemeToggle() {
  const current = elements.html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  updateThemeButtonA11y(current);

  if (!elements.themeToggle) return;
  elements.themeToggle.addEventListener('click', () => {
    const active = elements.html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = active === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'light' ? 'Mode Light Glass aktif' : 'Mode Dark Glass aktif', 'info');
  });
}

/* ==========================================================================
   Sliding Indicator Helper (Desktop Nav, Mobile Dock, Filter Tabs)
   ========================================================================== */
function moveIndicator(indicator, targetEl, containerEl) {
  if (!indicator || !targetEl || !containerEl) return;
  const containerRect = containerEl.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();

  if (containerRect.width === 0 || targetRect.width === 0) {
    indicator.style.opacity = '0';
    return;
  }

  const offsetX = targetRect.left - containerRect.left;
  indicator.style.width = `${targetRect.width}px`;
  indicator.style.transform = `translate3d(${offsetX}px, 0, 0)`;
  indicator.style.opacity = '1';
}

function syncNavIndicators() {
  const activeDesktop = document.querySelector('.desktop-nav .nav-link.is-active');
  const desktopContainer = activeDesktop ? activeDesktop.parentElement : null;
  moveIndicator(elements.desktopNavIndicator, activeDesktop, desktopContainer);

  const activeMobile = document.querySelector('.mobile-dock .dock-link.is-active');
  const mobileContainer = activeMobile ? activeMobile.parentElement : null;
  moveIndicator(elements.mobileNavIndicator, activeMobile, mobileContainer);
}

function syncFilterIndicator() {
  const activeTab = document.querySelector('.filter-tab.is-active');
  moveIndicator(elements.filterIndicator, activeTab, elements.filterBar);
}

/* ==========================================================================
   Active Section Tracking (Scroll Spy + Header Elevation)
   ========================================================================== */
function setActiveSection(sectionId) {
  elements.desktopNavLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
  });

  // Mobile dock has 5 items; map #pendidikan smoothly to #proyek or keep active clear
  const mobileTarget = sectionId === 'pendidikan' ? 'proyek' : sectionId;
  elements.mobileNavLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-section') === mobileTarget);
  });

  syncNavIndicators();
}

function initScrollSpy() {
  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    if (elements.header) {
      elements.header.classList.toggle('is-scrolled', scrollY > 16);
    }

    // Edge cases: very top & very bottom of document
    const docHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    if (scrollY < 100) {
      setActiveSection('hero');
      ticking = false;
      return;
    }
    if (scrollY + viewportHeight >= docHeight - 60) {
      setActiveSection('kontak');
      ticking = false;
      return;
    }

    // Pick section whose top is closest above mid-upper viewport anchor
    const anchor = scrollY + Math.min(viewportHeight * 0.34, 280);
    let currentId = 'hero';
    for (const section of elements.sections) {
      if (section.offsetTop <= anchor) {
        currentId = section.id;
      }
    }
    setActiveSection(currentId);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  // Instant visual feedback when clicking nav links
  [...elements.desktopNavLinks, ...elements.mobileNavLinks].forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-section');
      if (targetId) setActiveSection(targetId);
    });
  });

  updateOnScroll();
}

/* ==========================================================================
   Scroll Reveal (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!revealEls.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Projects Rendering & Animated Category Filter
   ========================================================================== */
function createProjectCardHTML(project) {
  const visibleTools = project.tools.slice(0, 4);
  const extraCount = project.tools.length - visibleTools.length;
  const toolsHtml = visibleTools
    .map((tool) => `<span class="glass-chip chip-sm mono-chip">${escapeHtml(tool)}</span>`)
    .join('');
  const extraHtml = extraCount > 0 ? `<span class="glass-chip chip-sm mono-chip">+${extraCount}</span>` : '';

  return `
    <article
      class="project-card glass-surface glass-specular is-entering"
      role="button"
      tabindex="0"
      data-project-id="${escapeHtml(project.id)}"
      aria-label="Lihat detail proyek: ${escapeHtml(project.title)}"
    >
      <div class="project-banner" aria-hidden="true">
        ${getProjectIllustration(project.illustration)}
      </div>
      <div class="project-card-body">
        <div class="project-meta-row">
          <span class="glass-badge mono">${escapeHtml(project.category)}</span>
          <span class="project-index mono">/${escapeHtml(project.index)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-desc">${escapeHtml(project.description)}</p>
        <div class="chip-group project-tools">
          ${toolsHtml}${extraHtml}
        </div>
        <div class="project-footer">
          <span>Lihat Detail</span>
          <span class="project-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </span>
        </div>
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProjects(category, animateOut = false) {
  if (!elements.projectsGrid) return;

  const filtered =
    category === 'Semua'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.category === category);

  const performSwap = () => {
    elements.projectsGrid.innerHTML = filtered.map(createProjectCardHTML).join('');
    bindProjectCardEvents();

    const cards = Array.from(elements.projectsGrid.querySelectorAll('.project-card'));
    if (prefersReducedMotion) {
      cards.forEach((card) => card.classList.remove('is-entering'));
      return;
    }

    cards.forEach((card, idx) => {
      window.setTimeout(() => {
        card.classList.remove('is-entering');
      }, 28 + idx * 55);
    });
  };

  if (animateOut && !prefersReducedMotion) {
    const existing = Array.from(elements.projectsGrid.querySelectorAll('.project-card'));
    existing.forEach((card) => card.classList.add('is-leaving'));
    window.setTimeout(performSwap, 160);
  } else {
    performSwap();
  }
}

function bindProjectCardEvents() {
  if (!elements.projectsGrid) return;
  const cards = Array.from(elements.projectsGrid.querySelectorAll('.project-card'));
  cards.forEach((card) => {
    const open = () => {
      const id = card.getAttribute('data-project-id');
      const project = PORTFOLIO_CONFIG.projects.find((p) => p.id === id);
      if (project) openProjectModal(project, card);
    };

    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  bindPointerGlow(cards);
}

function initProjectFilters() {
  elements.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextFilter = tab.getAttribute('data-filter') || 'Semua';
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;
      elements.filterTabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      syncFilterIndicator();
      renderProjects(activeFilter, true);
    });
  });

  renderProjects(activeFilter, false);
  window.requestAnimationFrame(syncFilterIndicator);
}

/* ==========================================================================
   Glass Project Detail Modal (Zoom-Fade + A11y Focus Handling)
   ========================================================================== */
function openProjectModal(project, triggerEl) {
  if (!elements.modal) return;
  lastFocusedElement = triggerEl || document.activeElement;

  elements.modalCategory.textContent = project.category;
  elements.modalVisual.innerHTML = getProjectIllustration(project.illustration);
  elements.modalTitle.textContent = project.title;
  elements.modalDesc.textContent = project.description;
  elements.modalFocus.textContent = project.focus;
  elements.modalTools.innerHTML = project.tools
    .map((tool) => `<span class="glass-chip mono-chip">${escapeHtml(tool)}</span>`)
    .join('');

  configureExternalLink(elements.modalGithub, project.githubUrl, 'GitHub Proyek');
  configureExternalLink(elements.modalDemo, project.demoUrl, 'Demo / Dokumentasi Proyek');

  elements.modal.hidden = false;
  elements.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  // Always start modal scrolled to top when switching projects
  const modalDialog = elements.modal.querySelector('.glass-modal');
  if (modalDialog) modalDialog.scrollTop = 0;

  // Force reflow so enter transition plays cleanly
  void elements.modal.offsetWidth;
  elements.modal.classList.add('is-open');

  window.setTimeout(() => {
    if (elements.modalClose) elements.modalClose.focus({ preventScroll: true });
  }, 40);
}

function closeProjectModal() {
  if (!elements.modal || elements.modal.hidden) return;
  elements.modal.classList.remove('is-open');
  elements.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  const finalize = () => {
    elements.modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  };

  if (prefersReducedMotion) {
    finalize();
  } else {
    window.setTimeout(finalize, 280);
  }
}

function initModal() {
  if (!elements.modal) return;

  if (elements.modalClose) {
    elements.modalClose.addEventListener('click', closeProjectModal);
  }

  elements.modal.addEventListener('click', (event) => {
    if (event.target === elements.modal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (elements.modal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeProjectModal();
      return;
    }

    // Keep keyboard focus trapped inside open modal dialog
    if (event.key === 'Tab') {
      const focusable = Array.from(
        elements.modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   Copy Email with Clipboard API + Fallback & Glass Toast
   ========================================================================== */
async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  if (!ok) throw new Error('Clipboard copy failed');
}

function initCopyEmail() {
  if (!elements.copyEmailBtn) return;
  let resetBtnTimer = null;

  elements.copyEmailBtn.addEventListener('click', async () => {
    try {
      await copyTextToClipboard(PORTFOLIO_CONFIG.email);
      elements.copyEmailBtn.classList.add('is-copied');
      if (elements.copyEmailLabel) elements.copyEmailLabel.textContent = 'Email Disalin';
      showToast(`Email ${PORTFOLIO_CONFIG.email} berhasil disalin`, 'success');

      if (resetBtnTimer) clearTimeout(resetBtnTimer);
      resetBtnTimer = window.setTimeout(() => {
        elements.copyEmailBtn.classList.remove('is-copied');
        if (elements.copyEmailLabel) elements.copyEmailLabel.textContent = 'Salin Email';
      }, 2200);
    } catch (err) {
      showToast('Tidak dapat menyalin otomatis — silakan salin manual', 'info');
    }
  });
}

/* ==========================================================================
   Subtle Pointer-Follow Specular Glare (Desktop Fine Pointer Only)
   ========================================================================== */
function bindPointerGlow(nodeList) {
  if (prefersReducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  nodeList.forEach((el) => {
    if (el.dataset.glowBound === '1') return;
    el.dataset.glowBound = '1';

    let rafId = null;
    el.addEventListener('pointermove', (event) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        rafId = null;
      });
    });
  });
}

/* ==========================================================================
   Initialization
   ========================================================================== */
function init() {
  hydrateProfileConfig();
  initThemeToggle();
  initScrollReveal();
  initProjectFilters();
  initModal();
  initCopyEmail();
  initScrollSpy();

  bindPointerGlow(Array.from(document.querySelectorAll('.glass-specular')));
  document.addEventListener('click', handlePlaceholderClick);

  // Recalculate sliding glass indicators on viewport/font changes
  const recalcAll = () => {
    syncNavIndicators();
    syncFilterIndicator();
  };

  window.addEventListener('resize', recalcAll, { passive: true });
  window.addEventListener('load', recalcAll);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(recalcAll).catch(() => {});
  }

  window.requestAnimationFrame(recalcAll);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
