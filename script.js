/* ==========================================================================
   Aziz Nurhidayat — Portfolio Script
   Pure Vanilla JS · Zero Dependencies · Performance-First
   ========================================================================== */

'use strict';

/**
 * KONFIGURASI PROFIL & PROYEK
 */
const PORTFOLIO_CONFIG = {
  email: 'aziznurhidayatt@gmail.com',
  phoneDisplay: '0882000507216',
  phoneTel: '+62882000507216',
  whatsappUrl: 'https://wa.me/62882000507216',
  githubUrl: 'https://github.com/Neyooqt',
  linkedinUrl:
    'https://www.linkedin.com/in/aziznurhidayat?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  projects: [
    {
      id: 'cloud-flask-mariadb-termux',
      index: '01',
      categoryKey: 'server',
      illustration: 'server',
      githubUrl: '#',
      demoUrl: '#',
      id_content: {
        category: 'Server & Cloud',
        title: 'Pengembangan Server Cloud Mandiri Menggunakan Flask dan MariaDB di Lingkungan Termux',
        description:
          'Membangun server cloud pribadi mandiri berbasis Python Flask dan basis data MariaDB yang berjalan di lingkungan Termux.',
        focus:
          'Perancangan arsitektur layanan self-hosted di lingkungan Termux, integrasi aplikasi web berbasis Python Flask dengan basis data MariaDB, serta pengelolaan layanan melalui antarmuka Linux CLI.',
        tools: ['Python', 'Flask', 'MariaDB', 'Termux', 'Linux CLI']
      },
      en_content: {
        category: 'Server & Cloud',
        title: 'Self-Hosted Cloud Server Development Using Flask and MariaDB on Termux',
        description:
          'Built a personal self-hosted cloud server powered by Python Flask and a MariaDB database running inside a Termux environment.',
        focus:
          'Designing self-hosted service architecture in Termux, integrating Python Flask web applications with MariaDB, and managing services through the Linux CLI.',
        tools: ['Python', 'Flask', 'MariaDB', 'Termux', 'Linux CLI']
      }
    },
    {
      id: 'sarana-sekolah-smpn2-babakan-cikao',
      index: '02',
      categoryKey: 'implementation',
      illustration: 'school',
      githubUrl: '#',
      demoUrl: '#',
      id_content: {
        category: 'Implementasi Teknologi',
        title: 'Pengembangan dan Pengadaan Sarana Sekolah Berbasis Teknologi di SMP Negeri 2 Babakan Cikao',
        description:
          'Inisiatif pengembangan serta pengadaan fasilitas pendukung berbasis teknologi untuk menunjang kegiatan belajar di SMP Negeri 2 Babakan Cikao.',
        focus:
          'Perencanaan kebutuhan sistem, penyiapan infrastruktur teknologi pendukung kegiatan belajar, serta koordinasi implementasi langsung di lingkungan sekolah SMP Negeri 2 Babakan Cikao.',
        tools: ['Infrastruktur Teknologi', 'Perencanaan Sistem', 'Implementasi Lapangan']
      },
      en_content: {
        category: 'Tech Implementation',
        title: 'Development and Procurement of Technology-Based School Facilities at SMP Negeri 2 Babakan Cikao',
        description:
          'Initiative to develop and procure technology-based supporting facilities to enhance learning activities at SMP Negeri 2 Babakan Cikao.',
        focus:
          'System requirements planning, preparing supporting IT infrastructure for classroom activities, and coordinating on-site implementation at SMP Negeri 2 Babakan Cikao.',
        tools: ['IT Infrastructure', 'System Planning', 'Field Implementation']
      }
    },
    {
      id: 'iot-keamanan-motor-esp8266',
      index: '03',
      categoryKey: 'iot',
      illustration: 'iot',
      githubUrl: '#',
      demoUrl: '#',
      id_content: {
        category: 'IoT & Embedded',
        title: 'Sistem Keamanan Motor Berbasis IoT | ESP8266 + Vibration Sensor',
        description:
          'Prototipe sistem keamanan kendaraan bermotor berbasis IoT yang mendeteksi getaran mencurigakan menggunakan mikrokontroler ESP8266 dan sensor getar.',
        focus:
          'Integrasi mikrokontroler ESP8266 dengan sensor getar (vibration sensor), pembacaan pemicu getaran untuk deteksi dini aktivitas mencurigakan pada kendaraan bermotor, serta perancangan konsep sistem tertanam berbasis IoT.',
        tools: ['ESP8266', 'Vibration Sensor', 'IoT', 'Embedded Systems']
      },
      en_content: {
        category: 'IoT & Embedded',
        title: 'IoT-Based Motorcycle Security System | ESP8266 + Vibration Sensor',
        description:
          'An IoT motorcycle security prototype that detects suspicious vibrations using an ESP8266 microcontroller and a vibration sensor.',
        focus:
          'Integrating the ESP8266 microcontroller with a vibration sensor, reading vibration triggers for early detection of suspicious activity, and designing the embedded IoT system architecture.',
        tools: ['ESP8266', 'Vibration Sensor', 'IoT', 'Embedded Systems']
      }
    }
  ]
};

/**
 * Kamus Terjemahan ID / EN
 */
const I18N = {
  id: {
    pageTitle: 'Aziz Nurhidayat — Network Engineer & Sistem Telekomunikasi',
    pageDesc:
      'Portofolio Aziz Nurhidayat — Mahasiswa tingkat akhir Sistem Telekomunikasi di Universitas Pendidikan Indonesia (UPI) dengan pengalaman di bidang Network Engineering, IT Infrastructure, dan Technical Support.',
    skipLink: 'Langsung ke konten utama',
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      experience: 'Pengalaman',
      experienceShort: 'Magang',
      skills: 'Keahlian',
      projects: 'Proyek',
      education: 'Pendidikan',
      contact: 'Kontak',
      ariaMain: 'Navigasi utama',
      ariaMobile: 'Navigasi seluler',
      ariaLang: 'Pilih bahasa',
      backHomeAria: 'Kembali ke beranda Aziz Nurhidayat'
    },
    hero: {
      status: 'Terbuka untuk peluang NOC, Network Support & IT Infrastructure',
      headline: 'Network Engineer, IT Infrastructure & Technical Support',
      affiliation: 'Universitas Pendidikan Indonesia (UPI) — Program Studi Sistem Telekomunikasi',
      bio: 'Mahasiswa tingkat akhir Sistem Telekomunikasi dengan pengalaman magang di Telkomsel dan Disnakertrans Purwakarta dalam dokumentasi jaringan akses FTTH, pemetaan spasial ODP (MySIIS), validasi data, serta dukungan teknis IT.',
      ctaProjects: 'Lihat Proyek',
      ctaContact: 'Hubungi Saya',
      panelLabel: 'PROFIL · TELEKOMUNIKASI',
      specExpLabel: 'Pengalaman',
      specExpValue: '2 Magang · 10 Bulan',
      specFieldLabel: 'Fokus Utama',
      specFieldValue: 'FTTH · ODP · IT Support'
    },
    about: {
      eyebrow: '01 / TENTANG SAYA',
      title: 'Tentang Saya',
      p1: 'Mahasiswa tingkat akhir Sistem Telekomunikasi di Universitas Pendidikan Indonesia (UPI) yang memiliki pengalaman langsung dalam operasional infrastruktur jaringan dan dukungan teknis IT.',
      p2: 'Melalui dua program magang selama masing-masing 5 bulan di Telkomsel dan Disnakertrans Purwakarta, saya telah memperoleh pengalaman praktis dalam dokumentasi jaringan akses FTTH, pemetaan spasial koordinat tiang Optical Distribution Point (ODP) menggunakan MySIIS, validasi data pelanggan, serta penanganan permasalahan perangkat keras dan administrasi sistem digital.',
      p3: 'Saat ini, saya terbuka terhadap peluang karier tingkat pemula (entry-level) di bidang Network Operations Center (NOC), Network Support, Teknik Telekomunikasi, maupun Infrastruktur IT. Saya siap berkontribusi dalam mendukung pemeliharaan dan pengelolaan sistem jaringan agar tetap andal, stabil, dan optimal.',
      info1Label: 'Program Studi',
      info1Value: 'Sistem Telekomunikasi',
      info2Label: 'Kampus',
      info3Label: 'Pengalaman Magang',
      info3Value: 'Telkomsel & Disnakertrans',
      info3Sub: 'Masing-masing 5 bulan'
    },
    experience: {
      eyebrow: '02 / PENGALAMAN MAGANG',
      title: 'Pengalaman Magang',
      subtitle: 'Pengalaman praktik lapangan dalam operasional jaringan akses telekomunikasi dan dukungan teknis layanan publik.',
      exp1: {
        role: 'Access Network & Infrastructure',
        meta: '5 Bulan · Karawang',
        b1: 'Mengelola dan memvalidasi basis data pelanggan layanan internet broadband tetap (fixed broadband) IndiHome guna memastikan keakuratan data dan kesiapan layanan.',
        b2: 'Melakukan input dan pemetaan data spasial koordinat tiang Optical Distribution Point (ODP) untuk mendukung inventarisasi infrastruktur jaringan yang sudah ada serta perencanaan pembangunan jaringan baru.',
        b3: 'Melaksanakan verifikasi data pelanggan dan pemeriksaan kelayakan jaringan menggunakan platform geospasial internal Telkom/Telkomsel, yaitu MySIIS.',
        b4: 'Berkoordinasi dengan teknisi lapangan dan engineer jaringan untuk memastikan dokumentasi jaringan akses serat optik (fiber optik) tetap akurat dan mutakhir.'
      },
      exp2: {
        role: 'IT Support & Public Service Operations',
        meta: '5 Bulan · Purwakarta',
        b1: 'Memfasilitasi proses penerbitan dan pencetakan Kartu Identitas Pencari Kerja (Kartu Kuning / AK-1) bagi masyarakat pencari kerja di wilayah setempat.',
        b2: 'Memberikan bantuan teknis serta dukungan verifikasi akun kepada pengguna dalam mengakses dan menggunakan portal digital SIAPkerja milik Kementerian Ketenagakerjaan.',
        b3: 'Melakukan identifikasi dan penanganan permasalahan perangkat keras, perangkat lunak, serta perangkat pendukung, khususnya troubleshooting komputer kantor dan printer berkapasitas tinggi, guna memastikan kelancaran operasional pelayanan publik sehari-hari.',
        b4: 'Memverifikasi kelengkapan dokumen pemohon serta mengelola dan memelihara keakuratan data digital dalam sistem basis data ketenagakerjaan.'
      }
    },
    skills: {
      eyebrow: '03 / KEAHLIAN',
      title: 'Keahlian & Perangkat',
      subtitle: 'Kompetensi teknis dan tools yang digunakan selama magang, perkuliahan, dan proyek mandiri.',
      g1Title: 'Jaringan & Telekomunikasi',
      g1Meta: 'ACCESS & FTTH',
      g1t1: 'Jaringan Akses FTTH',
      g1t4: 'Jaringan Komputer',
      g1t5: 'Sistem Telekomunikasi',
      g2Title: 'Server & Cloud',
      g2Meta: 'SELF-HOSTED STACK',
      g3Title: 'IoT & Embedded',
      g3Meta: 'HARDWARE & SENSOR',
      g4Title: 'IT Support & Operasional',
      g4Meta: 'SUPPORT & DATA',
      g4t1: 'Troubleshooting Hardware & Software',
      g4t2: 'Validasi Data Pelanggan',
      g4t3: 'Administrasi Sistem Digital',
      g4t4: 'Implementasi Lapangan'
    },
    projects: {
      eyebrow: '04 / PROYEK',
      title: 'Proyek Unggulan',
      subtitle: 'Pilih kategori atau klik kartu proyek untuk melihat ringkasan teknis dan daftar tools.',
      filterAria: 'Filter kategori proyek',
      filterAll: 'Semua',
      filterServer: 'Server & Cloud',
      filterImpl: 'Implementasi Teknologi',
      filterIot: 'IoT & Embedded',
      viewDetail: 'Lihat Detail',
      cardAriaPrefix: 'Lihat detail proyek: '
    },
    education: {
      eyebrow: '05 / PENDIDIKAN',
      title: 'Pendidikan',
      subtitle: 'Latar belakang akademik di bidang telekomunikasi dan infrastruktur jaringan.',
      degree: 'Program Sarjana (S1)',
      program: 'Program Studi Sistem Telekomunikasi',
      status: 'Mahasiswa Tingkat Akhir',
      desc: 'Mempelajari sistem telekomunikasi, jaringan komputer, transmisi sinyal, dan infrastruktur TI dengan fokus terapan pada jaringan akses FTTH, server mandiri, serta prototipe Internet of Things (IoT).'
    },
    contact: {
      eyebrow: '06 / KONTAK',
      title: 'Kontak & Kolaborasi',
      desc: 'Terbuka untuk peluang kerja entry-level di bidang NOC, Network Support, Teknik Telekomunikasi, IT Infrastructure, maupun diskusi proyek teknis.',
      emailLabel: 'Email',
      copyEmail: 'Salin Email',
      copiedEmail: 'Email Disalin',
      sendEmail: 'Kirim Email',
      phoneLabel: 'No. HP / WhatsApp',
      copyPhone: 'Salin Nomor',
      copiedPhone: 'Nomor Disalin',
      call: 'Telepon'
    },
    modal: {
      summaryLabel: 'Ringkasan Proyek',
      focusLabel: 'Peran & Fokus Teknis',
      toolsLabel: 'Tools & Teknologi',
      demoBtn: 'Demo / Dokumentasi',
      closeAria: 'Tutup detail proyek'
    },
    footer: {
      subtitle: 'Sistem Telekomunikasi · Universitas Pendidikan Indonesia',
      backTopAria: 'Kembali ke atas'
    },
    theme: {
      toLight: 'Ganti ke mode terang',
      toDark: 'Ganti ke mode gelap',
      toastLight: 'Mode terang aktif',
      toastDark: 'Mode gelap aktif'
    },
    toast: {
      emailCopied: (email) => `Email ${email} berhasil disalin`,
      phoneCopied: (phone) => `Nomor ${phone} berhasil disalin`,
      copyFailed: 'Tidak dapat menyalin otomatis — silakan salin manual',
      placeholderLink: (label) => `Tautan ${label} belum tersedia`,
      langSwitched: 'Bahasa diubah ke Indonesia'
    }
  },
  en: {
    pageTitle: 'Aziz Nurhidayat — Network Engineer & Telecommunication Systems',
    pageDesc:
      'Portfolio of Aziz Nurhidayat — Final-year Telecommunication Systems student at Universitas Pendidikan Indonesia (UPI) with hands-on experience in Network Engineering, IT Infrastructure, and Technical Support.',
    skipLink: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      experienceShort: 'Intern',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
      ariaLang: 'Select language',
      backHomeAria: 'Back to Aziz Nurhidayat home'
    },
    hero: {
      status: 'Open to NOC, Network Support & IT Infrastructure roles',
      headline: 'Network Engineer, IT Infrastructure & Technical Support',
      affiliation: 'Universitas Pendidikan Indonesia (UPI) — Telecommunication Systems',
      bio: 'Final-year Telecommunication Systems student with internship experience at Telkomsel and Disnakertrans Purwakarta in FTTH access network documentation, ODP spatial mapping (MySIIS), data validation, and IT technical support.',
      ctaProjects: 'View Projects',
      ctaContact: 'Contact Me',
      panelLabel: 'PROFILE · TELECOMMUNICATIONS',
      specExpLabel: 'Experience',
      specExpValue: '2 Internships · 10 Mos',
      specFieldLabel: 'Core Focus',
      specFieldValue: 'FTTH · ODP · IT Support'
    },
    about: {
      eyebrow: '01 / ABOUT ME',
      title: 'About Me',
      p1: 'Final-year Telecommunication Systems student at Universitas Pendidikan Indonesia (UPI) with hands-on experience in network infrastructure operations and IT technical support.',
      p2: 'Through two 5-month internship programs at Telkomsel and Disnakertrans Purwakarta, I gained practical experience in FTTH access network documentation, spatial coordinate mapping of Optical Distribution Point (ODP) poles using MySIIS, customer data validation, hardware troubleshooting, and digital system administration.',
      p3: 'Currently, I am open to entry-level career opportunities in Network Operations Center (NOC), Network Support, Telecommunication Engineering, and IT Infrastructure. I am ready to contribute to maintaining and managing reliable, stable, and optimal network systems.',
      info1Label: 'Study Program',
      info1Value: 'Telecommunication Systems',
      info2Label: 'University',
      info3Label: 'Internships',
      info3Value: 'Telkomsel & Disnakertrans',
      info3Sub: '5 months each'
    },
    experience: {
      eyebrow: '02 / INTERNSHIP EXPERIENCE',
      title: 'Internship Experience',
      subtitle: 'Practical field experience in telecom access network operations and public service IT support.',
      exp1: {
        role: 'Access Network & Infrastructure',
        meta: '5 Months · Karawang',
        b1: 'Managed and validated the IndiHome fixed broadband customer database to ensure data accuracy and service readiness.',
        b2: 'Input and mapped spatial coordinate data for Optical Distribution Point (ODP) poles to support existing network infrastructure inventory and new network rollout planning.',
        b3: 'Verified customer records and checked network feasibility using the internal Telkom/Telkomsel geospatial platform, MySIIS.',
        b4: 'Coordinated with field technicians and network engineers to keep fiber optic access network documentation accurate and up to date.'
      },
      exp2: {
        role: 'IT Support & Public Service Operations',
        meta: '5 Months · Purwakarta',
        b1: 'Facilitated the issuance and printing of Job Seeker ID Cards (Kartu Kuning / AK-1) for local job seekers.',
        b2: 'Provided technical assistance and account verification support to users accessing the Ministry of Manpower’s SIAPkerja digital portal.',
        b3: 'Identified and resolved hardware, software, and peripheral issues—especially troubleshooting office PCs and high-capacity printers—to keep daily public service operations running smoothly.',
        b4: 'Verified applicant document completeness and maintained digital data accuracy within the employment database system.'
      }
    },
    skills: {
      eyebrow: '03 / SKILLS',
      title: 'Skills & Tools',
      subtitle: 'Technical competencies and tools applied across internships, coursework, and personal projects.',
      g1Title: 'Network & Telecommunications',
      g1Meta: 'ACCESS & FTTH',
      g1t1: 'FTTH Access Network',
      g1t4: 'Computer Networking',
      g1t5: 'Telecommunication Systems',
      g2Title: 'Server & Cloud',
      g2Meta: 'SELF-HOSTED STACK',
      g3Title: 'IoT & Embedded',
      g3Meta: 'HARDWARE & SENSOR',
      g4Title: 'IT Support & Operations',
      g4Meta: 'SUPPORT & DATA',
      g4t1: 'Hardware & Software Troubleshooting',
      g4t2: 'Customer Data Validation',
      g4t3: 'Digital System Administration',
      g4t4: 'Field Implementation'
    },
    projects: {
      eyebrow: '04 / PROJECTS',
      title: 'Featured Projects',
      subtitle: 'Filter by category or click a project card to view its technical summary and toolset.',
      filterAria: 'Filter project category',
      filterAll: 'All',
      filterServer: 'Server & Cloud',
      filterImpl: 'Tech Implementation',
      filterIot: 'IoT & Embedded',
      viewDetail: 'View Details',
      cardAriaPrefix: 'View project details: '
    },
    education: {
      eyebrow: '05 / EDUCATION',
      title: 'Education',
      subtitle: 'Academic foundation in telecommunications and network infrastructure.',
      degree: "Bachelor's Degree (S1)",
      program: 'Telecommunication Systems Study Program',
      status: 'Final-Year Student',
      desc: 'Studying telecommunication systems, computer networks, signal transmission, and IT infrastructure with an applied focus on FTTH access networks, self-hosted servers, and IoT prototypes.'
    },
    contact: {
      eyebrow: '06 / CONTACT',
      title: 'Contact & Collaboration',
      desc: 'Open to entry-level opportunities in NOC, Network Support, Telecommunication Engineering, IT Infrastructure, and technical project discussions.',
      emailLabel: 'Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Email Copied',
      sendEmail: 'Send Email',
      phoneLabel: 'Phone / WhatsApp',
      copyPhone: 'Copy Number',
      copiedPhone: 'Number Copied',
      call: 'Call'
    },
    modal: {
      summaryLabel: 'Project Summary',
      focusLabel: 'Role & Technical Focus',
      toolsLabel: 'Tools & Technologies',
      demoBtn: 'Demo / Docs',
      closeAria: 'Close project details'
    },
    footer: {
      subtitle: 'Telecommunication Systems · Universitas Pendidikan Indonesia',
      backTopAria: 'Back to top'
    },
    theme: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      toastLight: 'Light mode active',
      toastDark: 'Dark mode active'
    },
    toast: {
      emailCopied: (email) => `Email ${email} copied to clipboard`,
      phoneCopied: (phone) => `Number ${phone} copied to clipboard`,
      copyFailed: 'Could not copy automatically — please copy manually',
      placeholderLink: (label) => `${label} link is not available yet`,
      langSwitched: 'Language switched to English'
    }
  }
};

/**
 * Ilustrasi vektor teknis minimalis (inline SVG) per domain proyek.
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
        <path d="M126 112 H166 M234 112 H274" stroke="url(#srvStroke)" stroke-width="1.6" stroke-dasharray="4 4"/>
        <rect x="44" y="76" width="82" height="72" rx="12" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/>
        <circle cx="58" cy="90" r="2.6" fill="#22d3ee" fill-opacity="0.8"/>
        <circle cx="67" cy="90" r="2.6" fill="#3b82f6" fill-opacity="0.6"/>
        <path d="M58 110 L66 116 L58 122" stroke="#22d3ee" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 122 H92" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M58 133 H104" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="166" y="62" width="68" height="100" rx="14" fill="currentColor" fill-opacity="0.06" stroke="url(#srvStroke)" stroke-width="1.5"/>
        <rect x="178" y="78" width="44" height="16" rx="5" fill="#22d3ee" fill-opacity="0.16" stroke="#22d3ee" stroke-opacity="0.45"/>
        <circle cx="187" cy="86" r="2.3" fill="#34d399"/>
        <rect x="178" y="104" width="44" height="16" rx="5" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-opacity="0.4"/>
        <circle cx="187" cy="112" r="2.3" fill="#22d3ee"/>
        <rect x="178" y="130" width="44" height="16" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22"/>
        <circle cx="187" cy="138" r="2.3" fill="#818cf8"/>
        <g transform="translate(274,76)">
          <ellipse cx="41" cy="14" rx="34" ry="11" fill="#3b82f6" fill-opacity="0.16" stroke="#3b82f6" stroke-opacity="0.65" stroke-width="1.3"/>
          <path d="M7 14 V58 C7 64 22 69 41 69 C60 69 75 64 75 58 V14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.2"/>
          <path d="M7 36 C7 42 22 47 41 47 C60 47 75 42 75 36" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="1.2"/>
        </g>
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
        <path d="M200 72 L106 138 M200 72 L200 138 M200 72 L294 138" stroke="url(#schStroke)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <rect x="148" y="34" width="104" height="44" rx="13" fill="currentColor" fill-opacity="0.06" stroke="url(#schStroke)" stroke-width="1.5"/>
        <circle cx="170" cy="56" r="4" fill="#22d3ee"/>
        <path d="M184 52 H234 M184 60 H218" stroke="currentColor" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round"/>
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
        <circle cx="200" cy="112" r="92" stroke="#22d3ee" stroke-opacity="0.12" stroke-width="1.2" stroke-dasharray="5 6"/>
        <circle cx="200" cy="112" r="70" stroke="#818cf8" stroke-opacity="0.24" stroke-width="1.3"/>
        <circle cx="200" cy="112" r="50" stroke="#22d3ee" stroke-opacity="0.34" stroke-width="1.3"/>
        <g stroke="currentColor" stroke-opacity="0.38" stroke-width="2" stroke-linecap="round">
          <path d="M182 68 V77 M194 68 V77 M206 68 V77 M218 68 V77"/>
          <path d="M182 147 V156 M194 147 V156 M206 147 V156 M218 147 V156"/>
          <path d="M156 94 H165 M156 106 H165 M156 118 H165 M156 130 H165"/>
          <path d="M235 94 H244 M235 106 H244 M235 118 H244 M235 130 H244"/>
        </g>
        <rect x="165" y="77" width="70" height="70" rx="14" fill="currentColor" fill-opacity="0.08" stroke="url(#iotStroke)" stroke-width="1.7"/>
        <rect x="179" y="91" width="42" height="42" rx="8" fill="#22d3ee" fill-opacity="0.12" stroke="#22d3ee" stroke-opacity="0.45"/>
        <path d="M190 111 C196 105 204 105 210 111" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M194 116 C197.5 112.5 202.5 112.5 206 116" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="200" cy="121" r="2" fill="#34d399"/>
        <path d="M44 112 H64 L72 96 L82 128 L92 102 L100 112 H116" stroke="#22d3ee" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M284 112 H300 L308 100 L318 124 L328 96 L336 112 H356" stroke="#818cf8" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="200" y="196" text-anchor="middle" fill="currentColor" fill-opacity="0.58" font-family="JetBrains Mono, monospace" font-size="9">ESP8266 · VIBRATION SENSOR</text>
      </svg>
    `
  };

  return svgs[type] || svgs.server;
}

/* ==========================================================================
   State & DOM References
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentLang = 'id';
let activeFilter = 'all';
let activeModalProjectId = null;
let lastFocusedElement = null;

// Timers stored centrally so rapid clicks cancel previous timers cleanly
let toastTimer = null;
let filterTimer = null;
let modalCloseTimer = null;
let modalFocusTimer = null;
let emailResetTimer = null;
let phoneResetTimer = null;

const elements = {
  html: document.documentElement,
  metaTheme: document.getElementById('meta-theme-color'),
  metaDesc: document.getElementById('meta-description'),
  navBrandLink: document.getElementById('nav-brand-link'),
  desktopNav: document.getElementById('desktop-nav'),
  desktopNavIndicator: document.getElementById('desktop-nav-indicator'),
  desktopNavLinks: Array.from(document.querySelectorAll('.desktop-nav .nav-link')),
  mobileDock: document.getElementById('mobile-dock'),
  mobileNavIndicator: document.getElementById('mobile-nav-indicator'),
  mobileNavLinks: Array.from(document.querySelectorAll('.mobile-dock .dock-link')),
  langToggle: document.getElementById('lang-toggle'),
  langButtons: Array.from(document.querySelectorAll('.lang-btn')),
  themeToggle: document.getElementById('theme-toggle'),
  sections: Array.from(document.querySelectorAll('main .section-target')),
  filterBar: document.getElementById('project-filters'),
  filterIndicator: document.getElementById('filter-indicator'),
  filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
  projectsGrid: document.getElementById('projects-grid'),
  modal: document.getElementById('project-modal'),
  modalDialog: document.querySelector('#project-modal .modal-dialog'),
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
  copyPhoneBtn: document.getElementById('copy-phone-btn'),
  copyPhoneLabel: document.getElementById('copy-phone-label'),
  phoneText: document.getElementById('contact-phone-text'),
  telLink: document.getElementById('tel-link'),
  whatsappLink: document.getElementById('whatsapp-link'),
  socialGithub: document.getElementById('social-github'),
  socialLinkedin: document.getElementById('social-linkedin'),
  backTopBtn: document.getElementById('back-top-btn'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message'),
  toastIcon: document.getElementById('toast-icon'),
  footerYear: document.getElementById('footer-year')
};

/* ==========================================================================
   Helpers
   ========================================================================== */
function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}

function getDict() {
  return I18N[currentLang] || I18N.id;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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
    toastTimer = null;
  }, 2600);
}

/* ==========================================================================
   Profile Hydration & External Links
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
  if (elements.phoneText) {
    elements.phoneText.textContent = PORTFOLIO_CONFIG.phoneDisplay;
  }
  if (elements.telLink) {
    elements.telLink.setAttribute('href', `tel:${PORTFOLIO_CONFIG.phoneTel}`);
  }
  if (elements.whatsappLink) {
    elements.whatsappLink.setAttribute('href', PORTFOLIO_CONFIG.whatsappUrl);
  }
  if (elements.socialGithub) {
    elements.socialGithub.setAttribute('href', PORTFOLIO_CONFIG.githubUrl);
  }
  if (elements.socialLinkedin) {
    elements.socialLinkedin.setAttribute('href', PORTFOLIO_CONFIG.linkedinUrl);
  }
}

function configureModalLink(anchorEl, url, label) {
  if (!anchorEl) return;
  const isPlaceholder = !url || url === '#';
  anchorEl.setAttribute('href', isPlaceholder ? '#' : url);
  anchorEl.setAttribute('data-placeholder-label', label);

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
  showToast(getDict().toast.placeholderLink(label), 'info');
}

/* ==========================================================================
   Language Toggle (ID / EN) — Real-Time Without Reload
   ========================================================================== */
function applyLanguage(lang, showNotification = false) {
  currentLang = lang === 'en' ? 'en' : 'id';
  const dict = getDict();

  elements.html.setAttribute('lang', currentLang);
  document.title = dict.pageTitle;
  if (elements.metaDesc) {
    elements.metaDesc.setAttribute('content', dict.pageDesc);
  }

  // Update toggle button states
  elements.langButtons.forEach((btn) => {
    const active = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedValue(dict, key);
    if (typeof value === 'string') {
      el.textContent = value;
    }
  });

  // Update aria-labels & titles
  if (elements.navBrandLink) elements.navBrandLink.setAttribute('aria-label', dict.nav.backHomeAria);
  if (elements.desktopNav) elements.desktopNav.setAttribute('aria-label', dict.nav.ariaMain);
  if (elements.mobileDock) elements.mobileDock.setAttribute('aria-label', dict.nav.ariaMobile);
  if (elements.langToggle) elements.langToggle.setAttribute('aria-label', dict.nav.ariaLang);
  if (elements.filterBar) elements.filterBar.setAttribute('aria-label', dict.projects.filterAria);
  if (elements.modalClose) elements.modalClose.setAttribute('aria-label', dict.modal.closeAria);
  if (elements.backTopBtn) {
    elements.backTopBtn.setAttribute('aria-label', dict.footer.backTopAria);
    elements.backTopBtn.setAttribute('title', dict.footer.backTopAria);
  }

  // Update theme toggle a11y text in the active language
  const currentTheme = elements.html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  updateThemeButtonA11y(currentTheme);

  // Reset copy button labels if not currently showing "copied" state
  if (elements.copyEmailBtn && !elements.copyEmailBtn.classList.contains('is-copied') && elements.copyEmailLabel) {
    elements.copyEmailLabel.textContent = dict.contact.copyEmail;
  }
  if (elements.copyPhoneBtn && !elements.copyPhoneBtn.classList.contains('is-copied') && elements.copyPhoneLabel) {
    elements.copyPhoneLabel.textContent = dict.contact.copyPhone;
  }

  // Re-render project cards in the active language
  renderProjects(activeFilter, false);

  // Update open modal content if visible
  if (activeModalProjectId && elements.modal && !elements.modal.hidden) {
    const project = PORTFOLIO_CONFIG.projects.find((p) => p.id === activeModalProjectId);
    if (project) fillModalContent(project);
  }

  try {
    localStorage.setItem('an-portfolio-lang', currentLang);
  } catch (e) {
    /* ignore storage errors */
  }

  // Recalculate indicator widths after text changes
  window.requestAnimationFrame(() => {
    syncNavIndicators();
    syncFilterIndicator();
  });

  if (showNotification) {
    showToast(dict.toast.langSwitched, 'info');
  }
}

function initLanguageToggle() {
  let saved = 'id';
  try {
    const stored = localStorage.getItem('an-portfolio-lang');
    if (stored === 'en' || stored === 'id') saved = stored;
  } catch (e) {
    /* ignore */
  }

  applyLanguage(saved, false);

  elements.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (!targetLang || targetLang === currentLang) return;
      applyLanguage(targetLang, true);
    });
  });
}

/* ==========================================================================
   Theme Toggle (Dark / Light)
   ========================================================================== */
function updateThemeButtonA11y(theme) {
  if (!elements.themeToggle) return;
  const dict = getDict();
  const nextLabel = theme === 'dark' ? dict.theme.toLight : dict.theme.toDark;
  elements.themeToggle.setAttribute('aria-label', nextLabel);
  elements.themeToggle.setAttribute('title', nextLabel);
}

function applyTheme(theme) {
  elements.html.setAttribute('data-theme', theme);
  if (elements.metaTheme) {
    elements.metaTheme.setAttribute('content', theme === 'light' ? '#f4f7fb' : '#070b14');
  }
  updateThemeButtonA11y(theme);
  try {
    localStorage.setItem('an-portfolio-theme', theme);
  } catch (e) {
    /* ignore storage errors */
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
    const dict = getDict();
    showToast(next === 'light' ? dict.theme.toastLight : dict.theme.toastDark, 'info');
  });
}

/* ==========================================================================
   Sliding Indicator Helper (Nav & Filter Tabs)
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
  moveIndicator(elements.desktopNavIndicator, activeDesktop, elements.desktopNav);

  const activeMobile = document.querySelector('.mobile-dock .dock-link.is-active');
  moveIndicator(elements.mobileNavIndicator, activeMobile, elements.mobileDock);
}

function syncFilterIndicator() {
  const activeTab = document.querySelector('.filter-tab.is-active');
  moveIndicator(elements.filterIndicator, activeTab, elements.filterBar);
}

/* ==========================================================================
   Scroll Spy (Active Nav Highlighting)
   ========================================================================== */
function setActiveSection(sectionId) {
  elements.desktopNavLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
  });

  // Mobile dock has 5 items: map keahlian -> pengalaman, pendidikan -> proyek
  let mobileTarget = sectionId;
  if (sectionId === 'keahlian') mobileTarget = 'pengalaman';
  if (sectionId === 'pendidikan') mobileTarget = 'proyek';

  elements.mobileNavLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-section') === mobileTarget);
  });

  syncNavIndicators();
}

function initScrollSpy() {
  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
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

    const anchor = scrollY + Math.min(viewportHeight * 0.34, 260);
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

  [...elements.desktopNavLinks, ...elements.mobileNavLinks].forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-section');
      if (targetId) setActiveSection(targetId);
    });
  });

  updateOnScroll();
}

/* ==========================================================================
   Projects Rendering & Category Filter (race-condition free)
   ========================================================================== */
function getProjectContent(project) {
  return currentLang === 'en' ? project.en_content : project.id_content;
}

function createProjectCardHTML(project) {
  const dict = getDict();
  const content = getProjectContent(project);
  const visibleTools = content.tools.slice(0, 4);
  const extraCount = content.tools.length - visibleTools.length;
  const toolsHtml = visibleTools
    .map((tool) => `<span class="tag tag-sm mono-tag">${escapeHtml(tool)}</span>`)
    .join('');
  const extraHtml = extraCount > 0 ? `<span class="tag tag-sm mono-tag">+${extraCount}</span>` : '';

  return `
    <article
      class="surface-card project-card"
      role="button"
      tabindex="0"
      data-project-id="${escapeHtml(project.id)}"
      aria-label="${escapeHtml(dict.projects.cardAriaPrefix + content.title)}"
    >
      <div class="project-banner" aria-hidden="true">
        ${getProjectIllustration(project.illustration)}
      </div>
      <div class="project-card-body">
        <div class="project-meta-row">
          <span class="badge mono">${escapeHtml(content.category)}</span>
          <span class="project-index mono">/${escapeHtml(project.index)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(content.title)}</h3>
        <p class="project-desc">${escapeHtml(content.description)}</p>
        <div class="tag-list project-tools">
          ${toolsHtml}${extraHtml}
        </div>
        <div class="project-footer">
          <span>${escapeHtml(dict.projects.viewDetail)}</span>
          <span class="project-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </span>
        </div>
      </div>
    </article>
  `;
}

function renderProjects(categoryKey, animateOut = false) {
  if (!elements.projectsGrid) return;

  if (filterTimer) {
    clearTimeout(filterTimer);
    filterTimer = null;
  }

  const filtered =
    categoryKey === 'all'
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.categoryKey === categoryKey);

  const performSwap = () => {
    elements.projectsGrid.innerHTML = filtered.map(createProjectCardHTML).join('');
    bindProjectCardEvents();
  };

  if (animateOut && !prefersReducedMotion) {
    const existing = Array.from(elements.projectsGrid.querySelectorAll('.project-card'));
    existing.forEach((card) => card.classList.add('is-leaving'));
    filterTimer = window.setTimeout(() => {
      performSwap();
      filterTimer = null;
    }, 150);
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
}

function initProjectFilters() {
  elements.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextFilter = tab.getAttribute('data-filter') || 'all';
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
   Project Detail Modal (race-condition free + focus trap)
   ========================================================================== */
function fillModalContent(project) {
  const content = getProjectContent(project);
  elements.modalCategory.textContent = content.category;
  elements.modalVisual.innerHTML = getProjectIllustration(project.illustration);
  elements.modalTitle.textContent = content.title;
  elements.modalDesc.textContent = content.description;
  elements.modalFocus.textContent = content.focus;
  elements.modalTools.innerHTML = content.tools
    .map((tool) => `<span class="tag mono-tag">${escapeHtml(tool)}</span>`)
    .join('');

  configureModalLink(elements.modalGithub, project.githubUrl, 'GitHub');
  configureModalLink(elements.modalDemo, project.demoUrl, 'Demo / Docs');
}

function openProjectModal(project, triggerEl) {
  if (!elements.modal) return;

  // Cancel any pending close transition if reopened quickly
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }
  if (modalFocusTimer) {
    clearTimeout(modalFocusTimer);
    modalFocusTimer = null;
  }

  activeModalProjectId = project.id;
  lastFocusedElement = triggerEl || document.activeElement;
  fillModalContent(project);

  elements.modal.hidden = false;
  elements.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  if (elements.modalDialog) elements.modalDialog.scrollTop = 0;

  void elements.modal.offsetWidth;
  elements.modal.classList.add('is-open');

  modalFocusTimer = window.setTimeout(() => {
    if (elements.modalClose) elements.modalClose.focus({ preventScroll: true });
    modalFocusTimer = null;
  }, 40);
}

function closeProjectModal() {
  if (!elements.modal || elements.modal.hidden) return;

  if (modalFocusTimer) {
    clearTimeout(modalFocusTimer);
    modalFocusTimer = null;
  }

  elements.modal.classList.remove('is-open');
  elements.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  activeModalProjectId = null;

  const finalize = () => {
    elements.modal.hidden = true;
    modalCloseTimer = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  };

  if (prefersReducedMotion) {
    finalize();
  } else {
    if (modalCloseTimer) clearTimeout(modalCloseTimer);
    modalCloseTimer = window.setTimeout(finalize, 220);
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
   Clipboard Copy Helpers (Email & Phone)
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

function initCopyButtons() {
  if (elements.copyEmailBtn) {
    elements.copyEmailBtn.addEventListener('click', async () => {
      const dict = getDict();
      try {
        await copyTextToClipboard(PORTFOLIO_CONFIG.email);
        elements.copyEmailBtn.classList.add('is-copied');
        if (elements.copyEmailLabel) elements.copyEmailLabel.textContent = dict.contact.copiedEmail;
        showToast(dict.toast.emailCopied(PORTFOLIO_CONFIG.email), 'success');

        if (emailResetTimer) clearTimeout(emailResetTimer);
        emailResetTimer = window.setTimeout(() => {
          elements.copyEmailBtn.classList.remove('is-copied');
          if (elements.copyEmailLabel) elements.copyEmailLabel.textContent = getDict().contact.copyEmail;
          emailResetTimer = null;
        }, 2000);
      } catch (err) {
        showToast(dict.toast.copyFailed, 'info');
      }
    });
  }

  if (elements.copyPhoneBtn) {
    elements.copyPhoneBtn.addEventListener('click', async () => {
      const dict = getDict();
      try {
        await copyTextToClipboard(PORTFOLIO_CONFIG.phoneDisplay);
        elements.copyPhoneBtn.classList.add('is-copied');
        if (elements.copyPhoneLabel) elements.copyPhoneLabel.textContent = dict.contact.copiedPhone;
        showToast(dict.toast.phoneCopied(PORTFOLIO_CONFIG.phoneDisplay), 'success');

        if (phoneResetTimer) clearTimeout(phoneResetTimer);
        phoneResetTimer = window.setTimeout(() => {
          elements.copyPhoneBtn.classList.remove('is-copied');
          if (elements.copyPhoneLabel) elements.copyPhoneLabel.textContent = getDict().contact.copyPhone;
          phoneResetTimer = null;
        }, 2000);
      } catch (err) {
        showToast(dict.toast.copyFailed, 'info');
      }
    });
  }
}

/* ==========================================================================
   Initialization
   ========================================================================== */
function init() {
  hydrateProfileConfig();
  initThemeToggle();
  initProjectFilters();
  initLanguageToggle();
  initModal();
  initCopyButtons();
  initScrollSpy();

  document.addEventListener('click', handlePlaceholderClick);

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
