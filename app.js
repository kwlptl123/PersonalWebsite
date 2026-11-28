/* ==========================================================================
   Kewal Patel — Portfolio Engine & Zero-Frontend-Trace Hidden URL CMS
   ========================================================================== */

(() => {
  const STORAGE_KEY = 'kewal_portfolio_cms_v4';
  const PIN_KEY = 'kewal_portfolio_pin_v3';

  const DEFAULT_PORTRAIT_URL = 'documents/profile-portrait.webp';

  const DEFAULT_DATA = {
    profile: {
      name: 'Kewal Patel',
      eyebrow: 'SOFTWARE ENGINEER — MUMBAI / INDIA',
      headlineMain: 'Building enterprise systems, backend APIs &',
      headlineAccent: 'applied AI workflows.',
      email: 'Kwlptl123@gmail.com',
      phone: '+91 8454002950',
      location: 'India',
      portrait: DEFAULT_PORTRAIT_URL,
      currentRole: 'Software Developer @ Mverse Technologies',
      coreFocus: 'Node.js, Python, Angular, MySQL, ASP.NET Core',
      aiFocus: 'OpenAI GPT-4o, Document Extraction, Prompt Engineering',
      educationShort: 'B.E. Computer Engineering (8.6 CGPA) · MBA (Pursuing)',
      summary:
        'Software Engineer with nearly 3 years of experience developing enterprise web applications, backend services, workflow automation solutions, and AI-enabled business applications. Hands-on experience with Node.js, Python, Angular, MySQL, REST API development, and ASP.NET Core.',
      stats: [
        { value: '~3 Yrs', label: 'Production Experience' },
        { value: '9+', label: 'Enterprise Systems Delivered' }
      ]
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Software Developer',
        company: 'Mverse Technologies',
        period: 'Sep 2023 — Present',
        summary:
          'Designing and engineering full-stack enterprise ERP modules, RESTful backend architectures, and LLM-powered document automation systems.',
        highlights: [
          'Engineered AI-powered document parsing and financial reconciliation pipelines using Python, OpenAI GPT-4o-mini, and MySQL across multi-port ledger and tariff formats.',
          'Designed and developed enterprise-grade modules for Samson ERP (Maritime Workforce & Operations Management), digitizing the complete crew lifecycle from recruitment and onboarding to payroll, contracts, and offboarding.',
          'Built configurable workflow engines supporting multi-level approval hierarchies, role-based access control (RBAC), business validation rules, and real-time operational notifications.',
          'Architected scalable RESTful APIs using Node.js, Python, and ASP.NET Core with layered architectures and optimized MySQL schemas.'
        ],
        stack: ['Node.js', 'Python', 'Angular', 'MySQL', 'OpenAI API', 'ASP.NET Core (.NET)']
      }
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'Port Tariff Management & AI Data Fetcher',
        category: 'AI & Automation',
        startDate: '2024',
        endDate: 'Present',
        description:
          'AI-powered document processing pipeline integrating OpenAI GPT-4o-mini to extract structured tariff data from complex, semi-structured global port PDF documents.',
        highlights: [
          'Designed prompt engineering strategies converting unstructured tariff documents into standardized JSON with effective dates, charge categories, and page references.',
          'Built intelligent validation and post-processing workflows using Python (asyncio, aiohttp) before persisting to MySQL.',
          'Developed REST APIs exposing AI-extracted tariff data for downstream enterprise applications.'
        ],
        technologies: ['Python (asyncio, aiohttp)', 'OpenAI API (gpt-4o-mini)', 'MySQL', 'REST APIs'],
        tools: ['VS Code', 'GitHub Copilot', 'ChatGPT'],
        skills: ['Prompt Engineering', 'LLM PDF Extraction', 'Async Data Pipelines', 'JSON Schema Normalization']
      },
      {
        id: 'proj-2',
        title: 'Port Ledger Reconciliation System',
        category: 'AI & Automation',
        startDate: '2024',
        endDate: '',
        description:
          'Intelligent financial reconciliation engine processing financial ledgers across heterogeneous port data formats into a unified reconciliation model.',
        highlights: [
          'Built configurable parsing and normalization pipelines to transform diverse datasets into a single schema.',
          'Implemented rule-based, fuzzy matching, and AI-assisted validation to identify duplicate, missing, and mismatched transactions.',
          'Automated reconciliation reporting and exception analysis with a scalable framework for onboarding new port formats.'
        ],
        technologies: ['Python', 'MySQL'],
        tools: ['VS Code (with Copilot)', 'Gemini (Web)', 'ChatGPT (Web)'],
        skills: ['Fuzzy Matching', 'Financial Reconciliation', 'Data Normalization', 'Exception Analysis']
      },
      {
        id: 'proj-3',
        title: 'Vehicle Charging Route Optimizer — J M BAXI',
        category: 'Full-Stack Web',
        startDate: '2023',
        endDate: '2024',
        description:
          'Scalable backend and web platform managing commercial EV trips, optimizing routes, and tracking nationwide charging station availability.',
        highlights: [
          'Integrated real-time station availability with 5 km checkpoint scanning to assist heavy trucks and commercial vehicles.',
          'Identified regional infrastructure gaps where new charging stations are required.',
          'Implemented secure authentication, detailed trip logging, and database performance tuning for high-volume operations.'
        ],
        technologies: ['Angular', 'Node.js', 'MySQL', 'REST APIs'],
        tools: ['VS Code'],
        skills: ['Route Optimization', 'Geospatial Checkpoint Scanning', 'High-Volume SQL Tuning', 'Authentication']
      },
      {
        id: 'proj-4',
        title: 'Terminal Operation System — Portal Infosystems',
        category: 'Enterprise ERP',
        startDate: '2023',
        endDate: '2024',
        description:
          'End-to-end terminal operating system backend and portal suite handling ship registration, service scheduling, and government manifest compliance.',
        highlights: [
          'Architected backend APIs using Node.js from scratch for admin and agent portals.',
          'Automated invoice generation by integrating seamlessly with SAP.',
          'Created APIs for transmitting passenger and crew data to the government Sagar Setu portal for tax and manifest submission.'
        ],
        technologies: ['Angular', 'Node.js', 'MySQL', 'SAP Integration'],
        tools: ['VS Code'],
        skills: ['System Architecture', 'Government Portal Integration (Sagar Setu)', 'Automated Invoicing']
      },
      {
        id: 'proj-5',
        title: 'Online Courier & International Shipping System',
        category: 'Full-Stack & Mobile',
        startDate: '2023',
        endDate: '',
        description:
          'Web and Flutter mobile logistics system for international shipment booking, barcode parcel tracking, and AI-assisted identity onboarding.',
        highlights: [
          'Integrated third-party APIs for international shipment booking through aggregator platforms.',
          'Developed a Flutter mobile application with barcode scanning to streamline parcel handling and reduce entry errors.',
          'Designed an AI-assisted identity verification module using OpenAI APIs to validate Aadhaar information during onboarding.'
        ],
        technologies: ['Flutter', 'Node.js', 'Angular', 'MySQL', 'OpenAI API'],
        tools: ['VS Code'],
        skills: ['Barcode Scanning', 'AI Identity Verification', 'Third-Party Aggregator APIs', 'Mobile & Web Sync']
      },
      {
        id: 'proj-6',
        title: 'Invocus — IATA Compliant Invoice Generator',
        category: 'Full-Stack Web',
        startDate: '2023',
        endDate: '',
        description:
          'Automated document and invoice generation system compliant with government standards for shipments handled by IATA agents.',
        highlights: [
          'Engineered backend services in Node.js for post-booking and dispatch invoicing from courier aggregators.',
          'Created optimized data-driven SQL queries supporting high-volume billing operations.'
        ],
        technologies: ['Angular', 'Node.js', 'Flutter', 'MySQL'],
        tools: ['VS Code'],
        skills: ['IATA Compliance', 'Document Generation', 'SQL Query Optimization']
      },
      {
        id: 'proj-7',
        title: 'Clinical Trial Management System',
        category: 'Full-Stack Web',
        startDate: '2023',
        endDate: '',
        description:
          'Web-based healthcare system managing clinical trials, patient enrollment, symptom tracking, and medication study workflows.',
        highlights: [
          'Designed secure data handling with role-based access control (RBAC) and regulatory safeguards for sensitive patient records.',
          'Implemented structured data models and reporting features to analyze patient symptoms and treatment outcomes.'
        ],
        technologies: ['Angular', 'Node.js', 'Flutter', 'MySQL'],
        tools: ['VS Code'],
        skills: ['Role-Based Access Control (RBAC)', 'Healthcare Data Compliance', 'Clinical Reporting']
      },
      {
        id: 'proj-8',
        title: 'Smart Facial Recognition Attendance System',
        category: 'AI & Automation',
        startDate: '2023',
        endDate: '',
        description:
          'Machine learning web application utilizing the HOG (Histogram of Oriented Gradients) algorithm with OpenCV and dlib for facial pattern recognition.',
        highlights: [
          'Incorporated facial detection, landmark detection, and feature extraction to identify unique facial patterns.',
          'Built user registration, enrollment, and training dataset management workflows.'
        ],
        technologies: ['Python', 'OpenCV', 'dlib'],
        tools: ['VS Code'],
        skills: ['Computer Vision', 'HOG Feature Extraction', 'Facial Landmark Detection']
      },
      {
        id: 'proj-9',
        title: 'Samson ERP — Maritime Workforce & Operations',
        category: 'Enterprise ERP',
        startDate: 'Sep 2023',
        endDate: 'Present',
        description:
          'Enterprise-grade Maritime ERP platform digitizing the complete crew lifecycle from recruitment, onboarding, and deployment through contract management, payroll, certification tracking, and offboarding.',
        highlights: [
          'Designed configurable workflow engines supporting multi-level approval hierarchies, RBAC, and automated validation rules.',
          'Developed centralized master data management for crew profiles, certifications, contracts, visas, and historical audit trails.',
          'Automated manual operational workflows across HR, Operations, Crewing, and Finance teams.',
          'Engineered scalable RESTful APIs using layered architecture for high-performance transaction processing.'
        ],
        technologies: ['Angular', 'MySQL', 'REST APIs', 'ASP.NET Core (.NET)'],
        tools: ['Visual Studio', 'GitHub Copilot', 'ChatGPT', 'Gemini'],
        skills: ['Workflow Engines', 'RBAC Governance', 'Master Data Management', 'Enterprise ERP Architecture']
      }
    ],
    skills: [
      {
        id: 'sk-1',
        category: 'AI & Machine Learning',
        items: [
          'OpenAI API (GPT-4o / 4o-mini)',
          'Prompt Engineering',
          'LLM Document & PDF Parsing',
          'Structured JSON Extraction',
          'OpenCV, dlib & OCR',
          'TensorFlow, PyTorch & Keras'
        ]
      },
      {
        id: 'sk-2',
        category: 'Backend & Core Languages',
        items: [
          'Node.js & Express.js',
          'Python (asyncio, aiohttp)',
          'Core Java',
          'PHP & Django',
          'RESTful API Architecture',
          'ASP.NET Core (.NET)'
        ]
      },
      {
        id: 'sk-3',
        category: 'Frontend & Mobile',
        items: [
          'Angular',
          'React.js',
          'JavaScript (ES6+) & jQuery',
          'Flutter (Web & Mobile)',
          'HTML5 & Modern CSS'
        ]
      },
      {
        id: 'sk-4',
        category: 'Databases & Tools',
        items: [
          'MySQL (Schema & Query Tuning)',
          'MongoDB & SQLite',
          'SAP & Govt API Integration',
          'GitHub Copilot, ChatGPT, Gemini',
          'VS Code, Visual Studio & Azure'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Master of Business Administration (MBA)',
        institution: 'Manipal University Jaipur',
        year: '2025',
        score: 'Pursuing'
      },
      {
        id: 'edu-2',
        degree: 'B.E. in Computer Engineering',
        institution: 'Vasantdada Patil Pratishthan College of Engineering',
        year: '2023',
        score: 'CGPA: 8.60 / 10.00'
      },
      {
        id: 'edu-3',
        degree: 'Master in Full Stack Web Development',
        institution: 'Edureka Certification Program',
        year: 'Ongoing',
        score: 'Angular, React, Node.js, Express, MongoDB'
      }
    ],
    documents: [
      {
        id: 'doc-1',
        title: 'Curriculum Vitae / Resume',
        type: 'PDF',
        path: 'documents/KewalPatel-CV.pdf',
        description: 'Full engineering resume, experience & credentials',
        isPrimaryResume: true,
        showOnSite: true
      }
    ],
    socials: [
      {
        id: 'soc-1',
        platform: 'LinkedIn',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/',
        visible: false
      },
      {
        id: 'soc-2',
        platform: 'GitHub',
        label: 'GitHub',
        url: 'https://github.com/',
        visible: false
      }
    ]
  };

  let siteData = loadSiteData();
  let activeCategory = 'All';
  let searchQuery = '';
  let activeAdminTab = 'projects';
  let adminUnlocked = false;

  // Edit state trackers for CMS
  let editingProjectId = null;
  let editingExpId = null;
  let editingSkillId = null;
  let editingEduId = null;
  let editingDocId = null;
  let editingSocialId = null;

  function loadSiteData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      if (
        !parsed.profile ||
        !parsed.profile.portrait ||
        typeof parsed.profile.portrait !== 'string' ||
        parsed.profile.portrait.startsWith('data:image/jpeg;base64,') ||
        parsed.profile.portrait === 'profile-portrait.webp' ||
        parsed.profile.portrait === 'profile-portrait.jpg' ||
        parsed.profile.portrait === 'documents/profile-portrait.jpg'
      ) {
        parsed.profile.portrait = DEFAULT_PORTRAIT_URL;
      }
      if (!Array.isArray(parsed.profile.stats)) {
        parsed.profile.stats = structuredClone(DEFAULT_DATA.profile.stats);
      }
      if (!Array.isArray(parsed.documents)) {
        parsed.documents = structuredClone(DEFAULT_DATA.documents);
      }
      if (!Array.isArray(parsed.socials)) {
        parsed.socials = structuredClone(DEFAULT_DATA.socials);
      }
      return parsed;
    } catch (e) {
      return structuredClone(DEFAULT_DATA);
    }
  }

  function saveSiteData(msg = 'Updated & saved.') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    renderAll();
    showToast(msg);
  }

  // Cryptographic hash for verification so the actual passcode is NEVER revealed in plaintext
  const DEFAULT_PIN_HASH = '0ded688ee74a1511c09a4cc41ecc8272a6435b7f643b435b4dbf43a5cb329a3a';

  async function sha256(text) {
    const enc = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async function verifyAdminPin(enteredPin) {
    const enteredHash = await sha256(enteredPin);
    const storedHash = localStorage.getItem(PIN_KEY) || DEFAULT_PIN_HASH;
    return enteredHash === storedHash;
  }

  // ==========================================================================
  // Helper: Format Project Timeline (Start Date / End Date — one or both optional)
  // ==========================================================================
  function formatTimeline(startDate, endDate) {
    const s = (startDate || '').trim();
    const e = (endDate || '').trim();
    if (s && e) return `${s} — ${e}`;
    if (s) return s;
    if (e) return e;
    return '';
  }

  // ==========================================================================
  // Render Functions
  // ==========================================================================
  function renderAll() {
    renderHero();
    renderProjects();
    renderExperience();
    renderSkills();
    renderEducation();
    renderContact();
    if (adminUnlocked) {
      renderAdminPanel();
    }
  }

  function renderHero() {
    const { profile } = siteData;
    document.getElementById('brand-name').textContent = profile.name;
    document.getElementById('hero-eyebrow').textContent = profile.eyebrow;
    document.getElementById('hero-headline-main').textContent = profile.headlineMain;
    document.getElementById('hero-headline-accent').textContent = profile.headlineAccent;
    document.getElementById('hero-summary').textContent = profile.summary;

    const portraitImg = document.getElementById('hero-portrait');
    const portraitSrc = profile.portrait || DEFAULT_PORTRAIT_URL;
    if (portraitSrc) {
      portraitImg.src = portraitSrc;
      portraitImg.parentElement.style.display = 'block';
    } else {
      portraitImg.parentElement.style.display = 'none';
    }

    document.getElementById('dossier-role').textContent = profile.currentRole;
    document.getElementById('dossier-stack').textContent = profile.coreFocus;
    document.getElementById('dossier-ai').textContent = profile.aiFocus;
    document.getElementById('dossier-edu').textContent = profile.educationShort;

    const resumeBtn = document.getElementById('hero-resume-btn');
    if (resumeBtn) {
      const docs = siteData.documents || [];
      const primaryDoc =
        docs.find((d) => d.isPrimaryResume && d.showOnSite && d.path) ||
        docs.find((d) => d.type === 'PDF' && d.showOnSite && d.path);
      if (primaryDoc) {
        resumeBtn.href = primaryDoc.path;
        resumeBtn.textContent = `${primaryDoc.title || 'Resume / CV'} ↗`;
        resumeBtn.style.display = 'inline-flex';
      } else {
        resumeBtn.style.display = 'none';
      }
    }

    const statsEl = document.getElementById('hero-metrics');
    statsEl.innerHTML = (profile.stats || [])
      .map(
        (s) => `
      <div class="metric-block">
        <div class="metric-value">${escapeHtml(s.value)}</div>
        <div class="metric-label">${escapeHtml(s.label)}</div>
      </div>
    `
      )
      .join('');
  }

  function renderProjects() {
    const categories = ['All', ...new Set(siteData.projects.map((p) => p.category))];
    const pillsEl = document.getElementById('project-pills');
    pillsEl.innerHTML = categories
      .map(
        (cat) => `
      <button class="pill-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
      )
      .join('');

    pillsEl.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderProjects();
      });
    });

    const filtered = siteData.projects.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const allTags = [
        ...(p.technologies || p.stack || []),
        ...(p.tools || []),
        ...(p.skills || [])
      ];
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        allTags.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    const ledger = document.getElementById('projects-ledger');
    if (filtered.length === 0) {
      ledger.innerHTML = `<p style="padding: 2rem 0; color: var(--text-muted);">No matching projects found.</p>`;
      return;
    }

    ledger.innerHTML = filtered
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const isFirst = idx === 0;
        const techs = p.technologies || p.stack || [];
        const tools = p.tools || [];
        const skills = p.skills || [];
        const timelineStr = formatTimeline(p.startDate, p.endDate);

        // Render optional 3-set breakdown (Technologies, Tools, Skills) only for sets that have items
        const metaSetsHtml = [
          techs.length
            ? `<div class="meta-set-box">
              <span class="meta-set-label">Technologies</span>
              <div class="meta-set-tags">
                ${techs.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>`
            : '',
          tools.length
            ? `<div class="meta-set-box">
              <span class="meta-set-label">Tools &amp; Platforms</span>
              <div class="meta-set-tags">
                ${tools.map((t) => `<span class="chip chip-tool">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>`
            : '',
          skills.length
            ? `<div class="meta-set-box">
              <span class="meta-set-label">Engineering Skills</span>
              <div class="meta-set-tags">
                ${skills.map((s) => `<span class="chip chip-skill">${escapeHtml(s)}</span>`).join('')}
              </div>
            </div>`
            : ''
        ]
          .filter(Boolean)
          .join('');

        const previewTags = techs.length ? techs.slice(0, 4) : tools.length ? tools.slice(0, 3) : skills.slice(0, 3);

        return `
        <article class="project-row ${isFirst ? 'expanded' : ''}" data-id="${escapeHtml(p.id)}">
          <div class="project-summary">
            <span class="proj-num">${num}</span>
            <div class="proj-title-wrap">
              <h3>${escapeHtml(p.title)}</h3>
              <div class="proj-submeta">
                <span class="proj-domain">${escapeHtml(p.category)}</span>
                ${timelineStr ? `<span class="proj-date-badge">${escapeHtml(timelineStr)}</span>` : ''}
              </div>
            </div>
            <div class="proj-stack-preview">
              ${previewTags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="proj-toggle">+</span>
          </div>
          <div class="project-details">
            <p class="project-desc">${escapeHtml(p.description)}</p>
            ${p.highlights && p.highlights.length
            ? `<ul class="project-bullets">
                    ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                  </ul>`
            : ''
          }
            ${metaSetsHtml ? `<div class="project-meta-sets">${metaSetsHtml}</div>` : ''}
            ${p.documentPath
            ? `<div class="proj-attachment">
                    <a href="${escapeHtml(p.documentPath)}" target="_blank" rel="noopener noreferrer">
                      ${escapeHtml(p.documentLabel || 'View Attached Document / Media')} ↗
                    </a>
                  </div>`
            : ''
          }
          </div>
        </article>
      `;
      })
      .join('');

    ledger.querySelectorAll('.project-summary').forEach((row) => {
      row.addEventListener('click', () => {
        const article = row.closest('.project-row');
        article.classList.toggle('expanded');
      });
    });
  }

  function renderExperience() {
    const container = document.getElementById('experience-list');
    container.innerHTML = siteData.experience
      .map(
        (exp) => `
      <div class="exp-item">
        <div class="exp-meta">
          <div class="exp-period">${escapeHtml(exp.period)}</div>
          <div class="exp-company">${escapeHtml(exp.company)}</div>
          ${exp.location ? `<div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">${escapeHtml(exp.location)}</div>` : ''}
          <div style="margin-top: 0.85rem; display: flex; flex-wrap: wrap; gap: 0.35rem;">
            ${(exp.stack || []).map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
        <div class="exp-content">
          <h3>${escapeHtml(exp.role)}</h3>
          <p>${escapeHtml(exp.summary)}</p>
          <ul class="project-bullets">
            ${(exp.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `
      )
      .join('');
  }

  function renderSkills() {
    const container = document.getElementById('skills-matrix');
    container.innerHTML = siteData.skills
      .map(
        (group) => `
      <div class="skill-col">
        <h3>${escapeHtml(group.category)}</h3>
        <ul>
          ${(group.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
    `
      )
      .join('');
  }

  function renderEducation() {
    const container = document.getElementById('education-grid');
    container.innerHTML = siteData.education
      .map(
        (ed) => `
      <div class="edu-card">
        <span class="edu-year">${escapeHtml(ed.year)}</span>
        <h3>${escapeHtml(ed.degree)}</h3>
        <p>${escapeHtml(ed.institution)}</p>
        <span class="edu-score">${escapeHtml(ed.score)}</span>
      </div>
    `
      )
      .join('');

    const shelf = document.getElementById('documents-shelf');
    if (shelf) {
      const publicDocs = (siteData.documents || []).filter((d) => d.showOnSite && d.path);
      if (publicDocs.length) {
        shelf.innerHTML = `
          <div class="doc-shelf-header">
            <span class="doc-shelf-title">Documents, Resume &amp; Credentials</span>
          </div>
          <div class="doc-cards-grid">
            ${publicDocs
            .map(
              (doc) => `
              <a class="doc-card" href="${escapeHtml(doc.path)}" target="_blank" rel="noopener noreferrer">
                <div class="doc-card-meta">
                  <span class="doc-card-title">${escapeHtml(doc.title)}</span>
                  ${doc.description ? `<span class="doc-card-sub">${escapeHtml(doc.description)}</span>` : ''}
                </div>
                <span class="doc-type-badge">${escapeHtml(doc.type || 'DOC')}</span>
              </a>
            `
            )
            .join('')}
          </div>
        `;
      } else {
        shelf.innerHTML = '';
      }
    }
  }

  function getSocialIcon(platform) {
    const key = (platform || '').toLowerCase();
    if (key.includes('linkedin')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>';
    }
    if (key.includes('github')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>';
    }
    if (key.includes('twitter') || key === 'x' || key.includes('x (')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
    }
    if (key.includes('instagram')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>';
    }
    if (key.includes('youtube')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  }

  function renderContactSocials() {
    const container = document.getElementById('contact-socials');
    const line = document.getElementById('contact-socials-line');
    if (!container || !line) return;
    const activeSocials = (siteData.socials || []).filter((s) => s.visible && s.url && s.url.trim());
    if (!activeSocials.length) {
      container.innerHTML = '';
      line.style.display = 'none';
      return;
    }
    line.style.display = 'block';
    container.innerHTML = activeSocials
      .map(
        (s) => `
      <a class="social-link-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.label || s.platform)}">
        ${getSocialIcon(s.platform)}
        <span>${escapeHtml(s.label || s.platform)}</span>
      </a>
    `
      )
      .join('');
  }

  function renderContact() {
    const { profile } = siteData;
    const emailEl = document.getElementById('contact-email');
    emailEl.textContent = profile.email;
    emailEl.href = `mailto:${profile.email}`;

    const phoneEl = document.getElementById('contact-phone');
    phoneEl.textContent = profile.phone;
    phoneEl.href = `tel:${profile.phone.replace(/\s+/g, '')}`;

    document.getElementById('contact-location').textContent = profile.location;
    document.getElementById('footer-owner').textContent = profile.name;
    renderContactSocials();
  }

  // ==========================================================================
  // Strictly Hidden URL Router (No visible links or hints on frontend)
  // Opens ONLY when user visits:
  //   - .../#admin  or  .../#cms  or  .../#manage
  //   - .../?portal=admin
  // ==========================================================================
  function checkHiddenUrl() {
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    if (
      hash === '#admin' ||
      hash === '#cms' ||
      hash === '#manage' ||
      params.get('portal') === 'admin'
    ) {
      openCmsModal();
    }
  }

  function openCmsModal() {
    document.getElementById('cms-backdrop').classList.add('open');
    syncCmsView();
  }

  function closeCmsModal() {
    document.getElementById('cms-backdrop').classList.remove('open');
    if (['#admin', '#cms', '#manage'].includes(window.location.hash.toLowerCase())) {
      history.replaceState(null, document.title, window.location.pathname + window.location.search);
    }
  }

  function syncCmsView() {
    const lockBox = document.getElementById('cms-lock');
    const mainBox = document.getElementById('cms-main');
    if (!adminUnlocked) {
      lockBox.style.display = 'block';
      mainBox.style.display = 'none';
    } else {
      lockBox.style.display = 'none';
      mainBox.style.display = 'block';
      renderAdminPanel();
    }
  }

  // ==========================================================================
  // Admin CMS Panel (Add + Edit + Reorder + Delete for All Sections)
  // ==========================================================================
  function renderAdminPanel() {
    document.querySelectorAll('.cms-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeAdminTab);
    });

    const panel = document.getElementById('cms-panel');

    // ------------------------------------------------------------------------
    // TAB 1: PROJECTS (With Technology, Tools, Skills & Optional Start/End Dates + Full Edit)
    // ------------------------------------------------------------------------
    if (activeAdminTab === 'projects') {
      const editingProj = editingProjectId
        ? siteData.projects.find((p) => p.id === editingProjectId)
        : null;

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
          <h3>${editingProj ? '✏️ Edit Project: ' + escapeHtml(editingProj.title) : '+ Add New Project'}</h3>
          ${editingProj
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditProject()">Cancel Edit</button>`
          : ''
        }
        </div>
        <form id="cms-project-form">
          <div class="cms-grid-2">
            <div class="field">
              <label>Project Title *</label>
              <input type="text" name="title" class="input-control" required value="${escapeHtml(editingProj ? editingProj.title : '')}" placeholder="e.g. Port Tariff AI Data Fetcher" />
            </div>
            <div class="field">
              <label>Domain / Category *</label>
              <input type="text" name="category" class="input-control" required value="${escapeHtml(editingProj ? editingProj.category : '')}" placeholder="e.g. AI & Automation, Full-Stack Web, Enterprise ERP" />
            </div>
          </div>

          <div class="cms-grid-2">
            <div class="field">
              <label>Start Date / Year (Optional)</label>
              <input type="text" name="startDate" class="input-control" value="${escapeHtml(editingProj ? editingProj.startDate || '' : '')}" placeholder="e.g. Sep 2023 or 2024 (leave blank if not needed)" />
            </div>
            <div class="field">
              <label>End Date / Year (Optional)</label>
              <input type="text" name="endDate" class="input-control" value="${escapeHtml(editingProj ? editingProj.endDate || '' : '')}" placeholder="e.g. Present or Dec 2024 (leave blank if single year)" />
            </div>
          </div>

          <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 0.65rem; font-family: var(--font-mono);">
            Fill in any one, two, or all three sets below (comma-separated):
          </p>
          <div class="cms-grid-3">
            <div class="field">
              <label>1. Technologies (Optional)</label>
              <input type="text" name="technologies" class="input-control" value="${escapeHtml(editingProj ? (editingProj.technologies || editingProj.stack || []).join(', ') : '')}" placeholder="Python, Node.js, Angular, MySQL" />
            </div>
            <div class="field">
              <label>2. Tools &amp; Platforms (Optional)</label>
              <input type="text" name="tools" class="input-control" value="${escapeHtml(editingProj ? (editingProj.tools || []).join(', ') : '')}" placeholder="VS Code, GitHub Copilot, Gemini" />
            </div>
            <div class="field">
              <label>3. Skills Applied (Optional)</label>
              <input type="text" name="skills" class="input-control" value="${escapeHtml(editingProj ? (editingProj.skills || []).join(', ') : '')}" placeholder="Prompt Engineering, RBAC, REST APIs" />
            </div>
          </div>

          <div class="field">
            <label>Project Overview *</label>
            <textarea name="description" class="input-control" required>${escapeHtml(editingProj ? editingProj.description : '')}</textarea>
          </div>
          <div class="field">
            <label>Key Engineering Achievements (one bullet per line)</label>
            <textarea name="highlights" class="input-control">${escapeHtml(editingProj ? (editingProj.highlights || []).join('\n') : '')}</textarea>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>Attachment Path in documents/ folder (Optional)</label>
              <input type="text" name="documentPath" class="input-control" value="${escapeHtml(editingProj ? editingProj.documentPath || '' : '')}" placeholder="e.g. documents/architecture.pdf or documents/demo.png" />
            </div>
            <div class="field">
              <label>Attachment Button Label (Optional)</label>
              <input type="text" name="documentLabel" class="input-control" value="${escapeHtml(editingProj ? editingProj.documentLabel || '' : '')}" placeholder="e.g. View Architecture PDF" />
            </div>
          </div>
          <button type="submit" class="btn btn-solid">
            ${editingProj ? 'Save Changes to Project' : 'Publish Project'}
          </button>
        </form>
      </div>

      <h3>Existing Projects (${siteData.projects.length}) — Click "Edit" to modify any old data</h3>
      <div class="cms-list">
        ${siteData.projects
          .map(
            (p, idx) => `
          <div class="cms-item">
            <div>
              <strong>${idx + 1}. ${escapeHtml(p.title)}</strong>
              <span class="chip" style="margin-left: 0.45rem;">${escapeHtml(p.category)}</span>
              ${formatTimeline(p.startDate, p.endDate)
                ? `<span class="proj-date-badge" style="margin-left: 0.35rem;">${escapeHtml(formatTimeline(p.startDate, p.endDate))}</span>`
                : ''
              }
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveProject(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveProject(${idx}, 1)" ${idx === siteData.projects.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditProject('${p.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeProject('${p.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-project-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: editingProjectId || 'proj-' + Date.now(),
          title: fd.get('title').trim(),
          category: fd.get('category').trim(),
          startDate: fd.get('startDate').trim(),
          endDate: fd.get('endDate').trim(),
          description: fd.get('description').trim(),
          technologies: fd
            .get('technologies')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          tools: fd
            .get('tools')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          skills: fd
            .get('skills')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          highlights: fd
            .get('highlights')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          documentPath: fd.get('documentPath').trim(),
          documentLabel: fd.get('documentLabel').trim()
        };

        if (editingProjectId) {
          const i = siteData.projects.findIndex((p) => p.id === editingProjectId);
          if (i !== -1) siteData.projects[i] = payload;
          editingProjectId = null;
          saveSiteData('Project updated!');
        } else {
          siteData.projects.unshift(payload);
          saveSiteData('New project added!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 2: EXPERIENCE (Add + Edit + Delete)
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'experience') {
      const editingExp = editingExpId
        ? siteData.experience.find((x) => x.id === editingExpId)
        : null;

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
          <h3>${editingExp ? '✏️ Edit Experience: ' + escapeHtml(editingExp.company) : '+ Add Experience Entry'}</h3>
          ${editingExp
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditExp()">Cancel Edit</button>`
          : ''
        }
        </div>
        <form id="cms-exp-form">
          <div class="cms-grid-2">
            <div class="field">
              <label>Role Title *</label>
              <input type="text" name="role" class="input-control" required value="${escapeHtml(editingExp ? editingExp.role : '')}" />
            </div>
            <div class="field">
              <label>Company *</label>
              <input type="text" name="company" class="input-control" required value="${escapeHtml(editingExp ? editingExp.company : '')}" />
            </div>
          </div>
          <div class="cms-grid-3">
            <div class="field">
              <label>Period / Dates *</label>
              <input type="text" name="period" class="input-control" required value="${escapeHtml(editingExp ? editingExp.period : '')}" placeholder="Sep 2023 — Present" />
            </div>
            <div class="field">
              <label>Location / Type (Optional)</label>
              <input type="text" name="location" class="input-control" value="${escapeHtml(editingExp ? editingExp.location || '' : '')}" placeholder="e.g. Mumbai · Full-Time" />
            </div>
            <div class="field">
              <label>Tech Stack (comma-separated)</label>
              <input type="text" name="stack" class="input-control" value="${escapeHtml(editingExp ? (editingExp.stack || []).join(', ') : '')}" />
            </div>
          </div>
          <div class="field">
            <label>Summary *</label>
            <input type="text" name="summary" class="input-control" required value="${escapeHtml(editingExp ? editingExp.summary : '')}" />
          </div>
          <div class="field">
            <label>Key Achievements (one per line)</label>
            <textarea name="highlights" class="input-control">${escapeHtml(editingExp ? (editingExp.highlights || []).join('\n') : '')}</textarea>
          </div>
          <button type="submit" class="btn btn-solid">${editingExp ? 'Update Experience' : 'Save Experience'}</button>
        </form>
      </div>

      <h3>Existing Experience (${siteData.experience.length})</h3>
      <div class="cms-list">
        ${siteData.experience
          .map(
            (ex, idx) => `
          <div class="cms-item">
            <div>
              <strong>${escapeHtml(ex.role)} — ${escapeHtml(ex.company)}</strong>
              <span class="chip" style="margin-left: 0.5rem;">${escapeHtml(ex.period)}</span>
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveExperience(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveExperience(${idx}, 1)" ${idx === siteData.experience.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditExp('${ex.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeExperience('${ex.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-exp-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: editingExpId || 'exp-' + Date.now(),
          role: fd.get('role').trim(),
          company: fd.get('company').trim(),
          period: fd.get('period').trim(),
          location: fd.get('location').trim(),
          summary: fd.get('summary').trim(),
          stack: fd
            .get('stack')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          highlights: fd
            .get('highlights')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean)
        };

        if (editingExpId) {
          const i = siteData.experience.findIndex((x) => x.id === editingExpId);
          if (i !== -1) siteData.experience[i] = payload;
          editingExpId = null;
          saveSiteData('Experience updated!');
        } else {
          siteData.experience.unshift(payload);
          saveSiteData('Experience added!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 3: CAPABILITIES / SKILLS (Add + Edit + Delete)
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'skills') {
      const editingSk = editingSkillId
        ? siteData.skills.find((s) => s.id === editingSkillId)
        : null;

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
          <h3>${editingSk ? '✏️ Edit Skill Category: ' + escapeHtml(editingSk.category) : '+ Add Skill Category'}</h3>
          ${editingSk
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditSkill()">Cancel Edit</button>`
          : ''
        }
        </div>
        <form id="cms-skill-form">
          <div class="cms-grid-2">
            <div class="field">
              <label>Category Title *</label>
              <input type="text" name="category" class="input-control" required value="${escapeHtml(editingSk ? editingSk.category : '')}" />
            </div>
            <div class="field">
              <label>Skills (comma-separated) *</label>
              <input type="text" name="items" class="input-control" required value="${escapeHtml(editingSk ? (editingSk.items || []).join(', ') : '')}" />
            </div>
          </div>
          <button type="submit" class="btn btn-solid">${editingSk ? 'Update Skill Group' : 'Add Skill Group'}</button>
        </form>
      </div>

      <h3>Existing Skill Groups (${siteData.skills.length})</h3>
      <div class="cms-list">
        ${siteData.skills
          .map(
            (s, idx) => `
          <div class="cms-item">
            <div>
              <strong>${escapeHtml(s.category)}</strong>
              <div style="font-size: 0.82rem; color: var(--text-secondary);">${s.items.map(escapeHtml).join(', ')}</div>
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveSkill(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveSkill(${idx}, 1)" ${idx === siteData.skills.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditSkill('${s.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeSkill('${s.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-skill-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: editingSkillId || 'sk-' + Date.now(),
          category: fd.get('category').trim(),
          items: fd
            .get('items')
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean)
        };

        if (editingSkillId) {
          const i = siteData.skills.findIndex((s) => s.id === editingSkillId);
          if (i !== -1) siteData.skills[i] = payload;
          editingSkillId = null;
          saveSiteData('Skill group updated!');
        } else {
          siteData.skills.push(payload);
          saveSiteData('Skill group added!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 4: EDUCATION (Add + Edit + Delete)
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'education') {
      const editingEd = editingEduId
        ? siteData.education.find((e) => e.id === editingEduId)
        : null;

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
          <h3>${editingEd ? '✏️ Edit Education: ' + escapeHtml(editingEd.degree) : '+ Add Education / Certification'}</h3>
          ${editingEd
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditEdu()">Cancel Edit</button>`
          : ''
        }
        </div>
        <form id="cms-edu-form">
          <div class="cms-grid-2">
            <div class="field">
              <label>Degree / Certification *</label>
              <input type="text" name="degree" class="input-control" required value="${escapeHtml(editingEd ? editingEd.degree : '')}" />
            </div>
            <div class="field">
              <label>Institution / University *</label>
              <input type="text" name="institution" class="input-control" required value="${escapeHtml(editingEd ? editingEd.institution : '')}" />
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>Year / Status *</label>
              <input type="text" name="year" class="input-control" required value="${escapeHtml(editingEd ? editingEd.year : '')}" placeholder="e.g. 2023 or 2025 (Pursuing)" />
            </div>
            <div class="field">
              <label>CGPA / Details *</label>
              <input type="text" name="score" class="input-control" required value="${escapeHtml(editingEd ? editingEd.score : '')}" placeholder="e.g. CGPA: 8.60 / 10.00" />
            </div>
          </div>
          <button type="submit" class="btn btn-solid">${editingEd ? 'Update Education' : 'Add Education'}</button>
        </form>
      </div>

      <h3>Existing Education &amp; Certifications (${siteData.education.length})</h3>
      <div class="cms-list">
        ${siteData.education
          .map(
            (ed) => `
          <div class="cms-item">
            <div>
              <strong>${escapeHtml(ed.degree)}</strong> — ${escapeHtml(ed.institution)}
              <span class="chip" style="margin-left: 0.45rem;">${escapeHtml(ed.year)}</span>
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditEdu('${ed.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeEdu('${ed.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-edu-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: editingEduId || 'edu-' + Date.now(),
          degree: fd.get('degree').trim(),
          institution: fd.get('institution').trim(),
          year: fd.get('year').trim(),
          score: fd.get('score').trim()
        };

        if (editingEduId) {
          const i = siteData.education.findIndex((x) => x.id === editingEduId);
          if (i !== -1) siteData.education[i] = payload;
          editingEduId = null;
          saveSiteData('Education updated!');
        } else {
          siteData.education.push(payload);
          saveSiteData('Education added!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 5: DOCUMENTS & MEDIA (PDFs, Images, Certificates in documents/ folder)
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'documents') {
      const docs = siteData.documents || [];
      const editingDoc = editingDocId ? docs.find((d) => d.id === editingDocId) : null;

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.75rem;">
          <h3>${editingDoc ? '✏️ Edit Document: ' + escapeHtml(editingDoc.title) : '+ Add Document / Image / PDF'}</h3>
          ${editingDoc
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditDoc()">Cancel Edit</button>`
          : ''
        }
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem; font-family: var(--font-mono);">
          Place your PDFs &amp; images inside the <strong>documents/</strong> folder and reference them below (e.g. <code>documents/KewalPatel-CV.pdf</code> or <code>documents/certificate.png</code>).
        </p>
        <form id="cms-doc-form">
          <div class="cms-grid-2">
            <div class="field">
              <label>Document Title *</label>
              <input type="text" name="title" class="input-control" required value="${escapeHtml(editingDoc ? editingDoc.title : '')}" placeholder="e.g. Curriculum Vitae / Resume" />
            </div>
            <div class="field">
              <label>File Type *</label>
              <select name="type" class="input-control">
                ${['PDF', 'Image', 'Certificate', 'Document']
          .map((t) => `<option value="${t}" ${editingDoc && editingDoc.type === t ? 'selected' : ''}>${t}</option>`)
          .join('')}
              </select>
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>File Path (documents/... or URL) *</label>
              <input type="text" name="path" class="input-control" required value="${escapeHtml(editingDoc ? editingDoc.path : '')}" placeholder="documents/your-file.pdf" />
            </div>
            <div class="field">
              <label>Short Description (Optional)</label>
              <input type="text" name="description" class="input-control" value="${escapeHtml(editingDoc ? editingDoc.description || '' : '')}" placeholder="e.g. Verified Cloud Architecture Certificate" />
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap: 1.5rem; margin: 0.5rem 0 1.2rem;">
            <label style="display:flex; align-items:center; gap:0.45rem; font-size:0.86rem; cursor:pointer;">
              <input type="checkbox" name="showOnSite" ${!editingDoc || editingDoc.showOnSite ? 'checked' : ''} />
              Show on Website (Documents &amp; Credentials shelf)
            </label>
            <label style="display:flex; align-items:center; gap:0.45rem; font-size:0.86rem; cursor:pointer;">
              <input type="checkbox" name="isPrimaryResume" ${editingDoc && editingDoc.isPrimaryResume ? 'checked' : ''} />
              Use as Hero "Resume / CV" Button
            </label>
          </div>
          <button type="submit" class="btn btn-solid">${editingDoc ? 'Update Document' : 'Add Document'}</button>
        </form>
      </div>

      <h3>Stored Documents (${docs.length})</h3>
      <div class="cms-list">
        ${docs
          .map(
            (d, idx) => `
          <div class="cms-item">
            <div>
              <strong>${escapeHtml(d.title)}</strong>
              <span class="chip" style="margin-left: 0.45rem;">${escapeHtml(d.type || 'DOC')}</span>
              ${d.isPrimaryResume ? '<span class="chip" style="margin-left: 0.35rem; color: var(--accent);">Primary Resume</span>' : ''}
              ${!d.showOnSite ? '<span class="chip" style="margin-left: 0.35rem; opacity: 0.65;">Hidden</span>' : ''}
              <div style="font-size: 0.78rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 0.2rem;">${escapeHtml(d.path)}</div>
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveDoc(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveDoc(${idx}, 1)" ${idx === docs.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditDoc('${d.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeDoc('${d.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-doc-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const isPrimary = fd.get('isPrimaryResume') === 'on';
        const payload = {
          id: editingDocId || 'doc-' + Date.now(),
          title: fd.get('title').trim(),
          type: fd.get('type'),
          path: fd.get('path').trim(),
          description: fd.get('description').trim(),
          showOnSite: fd.get('showOnSite') === 'on',
          isPrimaryResume: isPrimary
        };

        if (!Array.isArray(siteData.documents)) siteData.documents = [];
        if (isPrimary) {
          siteData.documents.forEach((d) => {
            d.isPrimaryResume = false;
          });
        }

        if (editingDocId) {
          const i = siteData.documents.findIndex((d) => d.id === editingDocId);
          if (i !== -1) siteData.documents[i] = payload;
          editingDocId = null;
          saveSiteData('Document updated!');
        } else {
          siteData.documents.push(payload);
          saveSiteData('Document added!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 6: SOCIALS & FOOTER (Dynamically choose LinkedIn & Social Media links)
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'socials') {
      const socials = siteData.socials || [];
      const editingSoc = editingSocialId ? socials.find((s) => s.id === editingSocialId) : null;
      const platforms = [
        'LinkedIn',
        'GitHub',
        'X / Twitter',
        'Instagram',
        'YouTube',
        'Medium',
        'LeetCode',
        'Website / Portfolio',
        'Custom'
      ];

      panel.innerHTML = `
      <div class="cms-form-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem;">
          <h3>${editingSoc ? '✏️ Edit Social Link: ' + escapeHtml(editingSoc.label || editingSoc.platform) : '+ Add Social Media Link to Footer'}</h3>
          ${editingSoc
          ? `<button type="button" class="btn btn-ghost btn-sm" onclick="cancelEditSocial()">Cancel Edit</button>`
          : ''
        }
        </div>
        <form id="cms-social-form">
          <div class="cms-grid-3">
            <div class="field">
              <label>Choose Platform *</label>
              <select name="platform" class="input-control">
                ${platforms
          .map((pl) => `<option value="${pl}" ${editingSoc && editingSoc.platform === pl ? 'selected' : ''}>${pl}</option>`)
          .join('')}
              </select>
            </div>
            <div class="field">
              <label>Display Label (Optional)</label>
              <input type="text" name="label" class="input-control" value="${escapeHtml(editingSoc ? editingSoc.label || '' : '')}" placeholder="e.g. LinkedIn or @kewal" />
            </div>
            <div class="field">
              <label>Profile URL *</label>
              <input type="url" name="url" class="input-control" required value="${escapeHtml(editingSoc ? editingSoc.url : '')}" placeholder="https://linkedin.com/in/your-username" />
            </div>
          </div>
          <div style="margin: 0.35rem 0 1.15rem;">
            <label style="display:flex; align-items:center; gap:0.45rem; font-size:0.86rem; cursor:pointer;">
              <input type="checkbox" name="visible" ${!editingSoc || editingSoc.visible ? 'checked' : ''} />
              Show this link in the Website Footer
            </label>
          </div>
          <button type="submit" class="btn btn-solid">${editingSoc ? 'Update Social Link' : 'Add Social Link'}</button>
        </form>
      </div>

      <h3>Footer Social Links (${socials.length})</h3>
      <div class="cms-list">
        ${socials
          .map(
            (s, idx) => `
          <div class="cms-item">
            <div>
              <strong>${escapeHtml(s.label || s.platform)}</strong>
              <span class="chip" style="margin-left: 0.45rem;">${escapeHtml(s.platform)}</span>
              <span class="chip" style="margin-left: 0.35rem; ${s.visible ? 'color: #16a34a;' : 'opacity: 0.6;'}">${s.visible ? 'Visible in Footer' : 'Hidden'}</span>
              <div style="font-size: 0.78rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 0.2rem;">${escapeHtml(s.url)}</div>
            </div>
            <div class="cms-item-actions">
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveSocial(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="moveSocial(${idx}, 1)" ${idx === socials.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="toggleSocialVisibility('${s.id}')">${s.visible ? 'Hide' : 'Show'}</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="startEditSocial('${s.id}')">Edit</button>
              <button type="button" class="btn btn-danger" onclick="removeSocial('${s.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

      document.getElementById('cms-social-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const platform = fd.get('platform');
        const customLabel = fd.get('label').trim();
        const payload = {
          id: editingSocialId || 'soc-' + Date.now(),
          platform,
          label: customLabel || platform,
          url: fd.get('url').trim(),
          visible: fd.get('visible') === 'on'
        };

        if (!Array.isArray(siteData.socials)) siteData.socials = [];
        if (editingSocialId) {
          const i = siteData.socials.findIndex((s) => s.id === editingSocialId);
          if (i !== -1) siteData.socials[i] = payload;
          editingSocialId = null;
          saveSiteData('Social link updated!');
        } else {
          siteData.socials.push(payload);
          saveSiteData('Social link added to footer!');
        }
      });
    }

    // ------------------------------------------------------------------------
    // TAB 7: PROFILE, PORTRAIT & EMPLOYABILITY METRICS
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'profile') {
      const p = siteData.profile;
      const stats = p.stats || [];
      panel.innerHTML = `
      <div class="cms-form-box">
        <h3 style="margin-bottom: 1rem;">Edit Profile, Portrait &amp; Dossier</h3>
        <form id="cms-edit-profile">
          <div class="cms-grid-2">
            <div class="field">
              <label>Full Name</label>
              <input type="text" name="name" class="input-control" value="${escapeHtml(p.name)}" required />
            </div>
            <div class="field">
              <label>Eyebrow Location Tag</label>
              <input type="text" name="eyebrow" class="input-control" value="${escapeHtml(p.eyebrow)}" required />
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>Hero Headline (Main)</label>
              <input type="text" name="headlineMain" class="input-control" value="${escapeHtml(p.headlineMain)}" required />
            </div>
            <div class="field">
              <label>Hero Headline (Italic Accent)</label>
              <input type="text" name="headlineAccent" class="input-control" value="${escapeHtml(p.headlineAccent)}" required />
            </div>
          </div>
          <div class="cms-grid-3">
            <div class="field">
              <label>Email</label>
              <input type="email" name="email" class="input-control" value="${escapeHtml(p.email)}" required />
            </div>
            <div class="field">
              <label>Phone</label>
              <input type="text" name="phone" class="input-control" value="${escapeHtml(p.phone)}" required />
            </div>
            <div class="field">
              <label>Base Location</label>
              <input type="text" name="location" class="input-control" value="${escapeHtml(p.location || 'India')}" required />
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>Current Role (Dossier Card)</label>
              <input type="text" name="currentRole" class="input-control" value="${escapeHtml(p.currentRole)}" />
            </div>
            <div class="field">
              <label>Core Architecture (Dossier Card)</label>
              <input type="text" name="coreFocus" class="input-control" value="${escapeHtml(p.coreFocus)}" />
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>AI &amp; Data Systems (Dossier Card)</label>
              <input type="text" name="aiFocus" class="input-control" value="${escapeHtml(p.aiFocus)}" />
            </div>
            <div class="field">
              <label>Academic Summary (Dossier Card)</label>
              <input type="text" name="educationShort" class="input-control" value="${escapeHtml(p.educationShort)}" />
            </div>
          </div>
          <div class="cms-grid-2">
            <div class="field">
              <label>Portrait Path (in documents/ folder)</label>
              <input type="text" name="portrait" class="input-control" value="${escapeHtml(p.portrait && !p.portrait.startsWith('data:') ? p.portrait : '')}" placeholder="documents/profile-portrait.webp" />
            </div>
            <div class="field">
              <label>Or Upload Portrait Image (Overrides path)</label>
              <input type="file" id="cms-portrait-upload" accept="image/*" class="input-control" />
            </div>
          </div>
          <div class="field">
            <label>Summary Paragraph</label>
            <textarea name="summary" class="input-control" required>${escapeHtml(p.summary)}</textarea>
          </div>
          <button type="submit" class="btn btn-solid">Save Profile Changes</button>
        </form>
      </div>

      <div class="cms-form-box">
        <h3 style="margin-bottom: 0.75rem;">Employability Metrics (Hero Highlights)</h3>
        <form id="cms-metric-form" style="margin-bottom: 1rem;">
          <div class="cms-grid-2">
            <div class="field">
              <label>Metric Value *</label>
              <input type="text" name="value" class="input-control" required placeholder="e.g. ~3 Yrs or Open" />
            </div>
            <div class="field">
              <label>Metric Label *</label>
              <input type="text" name="label" class="input-control" required placeholder="e.g. Production Experience or Available for Roles" />
            </div>
          </div>
          <button type="submit" class="btn btn-ghost btn-sm">+ Add Metric</button>
        </form>
        <div class="cms-list">
          ${stats
          .map(
            (st, idx) => `
            <div class="cms-item">
              <div>
                <strong>${escapeHtml(st.value)}</strong> — ${escapeHtml(st.label)}
              </div>
              <div class="cms-item-actions">
                <button type="button" class="btn btn-danger" onclick="removeHeroMetric(${idx})">Delete</button>
              </div>
            </div>
          `
          )
          .join('')}
        </div>
      </div>
    `;

      document.getElementById('cms-portrait-upload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          siteData.profile.portrait = ev.target.result;
          saveSiteData('Portrait photo updated!');
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('cms-edit-profile').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        siteData.profile.name = fd.get('name').trim();
        siteData.profile.eyebrow = fd.get('eyebrow').trim();
        siteData.profile.headlineMain = fd.get('headlineMain').trim();
        siteData.profile.headlineAccent = fd.get('headlineAccent').trim();
        siteData.profile.email = fd.get('email').trim();
        siteData.profile.phone = fd.get('phone').trim();
        siteData.profile.location = fd.get('location').trim();
        siteData.profile.currentRole = fd.get('currentRole').trim();
        siteData.profile.coreFocus = fd.get('coreFocus').trim();
        siteData.profile.aiFocus = fd.get('aiFocus').trim();
        siteData.profile.educationShort = fd.get('educationShort').trim();
        const portraitPath = fd.get('portrait').trim();
        if (portraitPath) {
          siteData.profile.portrait = portraitPath;
        }
        siteData.profile.summary = fd.get('summary').trim();
        saveSiteData('Profile saved!');
      });

      document.getElementById('cms-metric-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (!Array.isArray(siteData.profile.stats)) siteData.profile.stats = [];
        siteData.profile.stats.push({
          value: fd.get('value').trim(),
          label: fd.get('label').trim()
        });
        saveSiteData('Employability metric added!');
      });
    }

    // ------------------------------------------------------------------------
    // TAB 6: BACKUP & PIN
    // ------------------------------------------------------------------------
    else if (activeAdminTab === 'settings') {
      panel.innerHTML = `
      <h3 style="margin-bottom: 0.75rem;">Data Backup &amp; Passcode</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 0.85rem; margin-bottom: 2rem;">
        <button class="btn btn-solid" onclick="downloadBackup()">Download JSON Backup</button>
        <label class="btn btn-ghost" style="cursor: pointer;">
          Import JSON Backup
          <input type="file" id="cms-import-file" accept=".json" style="display: none;" />
        </label>
        <button class="btn btn-danger" onclick="restoreDefaults()">Reset to Default Data</button>
      </div>
      <form id="cms-pin-form" style="max-width: 320px;">
        <input type="text" name="username" value="admin" autocomplete="username" style="display: none;" aria-hidden="true" />
        <div class="field">
          <label>Update Admin Passcode</label>
          <input type="password" name="pin" autocomplete="new-password" class="input-control" required placeholder="New Passcode" />
        </div>
        <button type="submit" class="btn btn-ghost">Save Passcode</button>
      </form>
    `;

      document.getElementById('cms-import-file').addEventListener('change', (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (parsed && parsed.profile && parsed.projects) {
              siteData = parsed;
              saveSiteData('Backup imported!');
            }
          } catch (err) {
            alert('Invalid JSON file.');
          }
        };
        r.readAsText(f);
      });

      document.getElementById('cms-pin-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const pin = new FormData(e.target).get('pin').trim();
        if (pin) {
          const hashed = await sha256(pin);
          localStorage.setItem(PIN_KEY, hashed);
          showToast('Passcode updated & hashed.');
          e.target.reset();
        }
      });
    }
  }

  // ==========================================================================
  // Global Handlers for Edit, Reorder & Delete
  // ==========================================================================
  window.startEditProject = function (id) {
    editingProjectId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditProject = function () {
    editingProjectId = null;
    renderAdminPanel();
  };

  window.moveProject = function (index, direction) {
    const target = index + direction;
    if (target < 0 || target >= siteData.projects.length) return;
    const temp = siteData.projects[index];
    siteData.projects[index] = siteData.projects[target];
    siteData.projects[target] = temp;
    saveSiteData('Project order updated!');
  };

  window.removeProject = function (id) {
    if (editingProjectId === id) editingProjectId = null;
    siteData.projects = siteData.projects.filter((p) => p.id !== id);
    saveSiteData('Project removed.');
  };

  window.startEditExp = function (id) {
    editingExpId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditExp = function () {
    editingExpId = null;
    renderAdminPanel();
  };

  window.moveExperience = function (index, direction) {
    const target = index + direction;
    if (target < 0 || target >= siteData.experience.length) return;
    const temp = siteData.experience[index];
    siteData.experience[index] = siteData.experience[target];
    siteData.experience[target] = temp;
    saveSiteData('Experience order updated!');
  };

  window.removeExperience = function (id) {
    if (editingExpId === id) editingExpId = null;
    siteData.experience = siteData.experience.filter((e) => e.id !== id);
    saveSiteData('Experience removed.');
  };

  window.startEditSkill = function (id) {
    editingSkillId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditSkill = function () {
    editingSkillId = null;
    renderAdminPanel();
  };

  window.moveSkill = function (index, direction) {
    const target = index + direction;
    if (target < 0 || target >= siteData.skills.length) return;
    const temp = siteData.skills[index];
    siteData.skills[index] = siteData.skills[target];
    siteData.skills[target] = temp;
    saveSiteData('Capabilities order updated!');
  };

  window.removeSkill = function (id) {
    if (editingSkillId === id) editingSkillId = null;
    siteData.skills = siteData.skills.filter((s) => s.id !== id);
    saveSiteData('Skill group removed.');
  };

  window.startEditEdu = function (id) {
    editingEduId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditEdu = function () {
    editingEduId = null;
    renderAdminPanel();
  };

  window.removeEdu = function (id) {
    if (editingEduId === id) editingEduId = null;
    siteData.education = siteData.education.filter((e) => e.id !== id);
    saveSiteData('Education entry removed.');
  };

  window.startEditDoc = function (id) {
    editingDocId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditDoc = function () {
    editingDocId = null;
    renderAdminPanel();
  };

  window.moveDoc = function (index, direction) {
    const docs = siteData.documents || [];
    const target = index + direction;
    if (target < 0 || target >= docs.length) return;
    const temp = docs[index];
    docs[index] = docs[target];
    docs[target] = temp;
    saveSiteData('Document order updated!');
  };

  window.removeDoc = function (id) {
    if (editingDocId === id) editingDocId = null;
    siteData.documents = (siteData.documents || []).filter((d) => d.id !== id);
    saveSiteData('Document removed.');
  };

  window.startEditSocial = function (id) {
    editingSocialId = id;
    renderAdminPanel();
    document.querySelector('.cms-window').scrollIntoView({ behavior: 'smooth' });
  };

  window.cancelEditSocial = function () {
    editingSocialId = null;
    renderAdminPanel();
  };

  window.moveSocial = function (index, direction) {
    const socials = siteData.socials || [];
    const target = index + direction;
    if (target < 0 || target >= socials.length) return;
    const temp = socials[index];
    socials[index] = socials[target];
    socials[target] = temp;
    saveSiteData('Social link order updated!');
  };

  window.toggleSocialVisibility = function (id) {
    const soc = (siteData.socials || []).find((s) => s.id === id);
    if (soc) {
      soc.visible = !soc.visible;
      saveSiteData(soc.visible ? 'Link shown in footer!' : 'Link hidden from footer.');
    }
  };

  window.removeSocial = function (id) {
    if (editingSocialId === id) editingSocialId = null;
    siteData.socials = (siteData.socials || []).filter((s) => s.id !== id);
    saveSiteData('Social link removed.');
  };

  window.removeHeroMetric = function (index) {
    if (!Array.isArray(siteData.profile.stats)) return;
    siteData.profile.stats.splice(index, 1);
    saveSiteData('Metric removed.');
  };

  window.downloadBackup = function () {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kewal-patel-portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  window.restoreDefaults = function () {
    if (confirm('Reset all portfolio entries back to default resume data?')) {
      siteData = structuredClone(DEFAULT_DATA);
      saveSiteData('Restored default data.');
    }
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function showToast(msg) {
    const t = document.getElementById('toast-banner');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    checkHiddenUrl();

    window.addEventListener('hashchange', checkHiddenUrl);

    const searchInput = document.getElementById('project-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProjects();
      });
    }

    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      themeBtn.textContent = next === 'dark' ? 'LIGHT MODE' : 'DARK MODE';
    });

    document.getElementById('cms-unlock-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = document.getElementById('cms-pin-input').value.trim();
      const isValid = await verifyAdminPin(val);
      if (isValid) {
        adminUnlocked = true;
        document.getElementById('cms-pin-err').style.display = 'none';
        document.getElementById('cms-pin-input').value = '';
        syncCmsView();
      } else {
        document.getElementById('cms-pin-err').style.display = 'block';
      }
    });

    document.querySelectorAll('.cms-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAdminTab = btn.dataset.tab;
        renderAdminPanel();
      });
    });

    document.getElementById('cms-close-btn').addEventListener('click', closeCmsModal);

    document.getElementById('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const subject = encodeURIComponent(`Inquiry from ${fd.get('name')}`);
      const body = encodeURIComponent(
        `Name: ${fd.get('name')}\nEmail: ${fd.get('email')}\n\n${fd.get('message')}`
      );
      window.location.href = `mailto:${siteData.profile.email}?subject=${subject}&body=${body}`;
      e.target.reset();
    });
  });
})();
