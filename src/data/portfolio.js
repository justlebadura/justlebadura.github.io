/**
 * Archivo central de contenido del portfolio.
 * Edita este archivo para actualizar tu correo, teléfono, enlaces sociales,
 * CV completo, retrato o proyectos.
 *
 * Para reemplazar imágenes: guarda tus archivos en `public/images/` y actualiza
 * las rutas aquí (empiezan por `/images/...`).
 */
export const portfolioData = {
  site: {
    title: 'Libardo Argumedo — Data Scientist & AI Engineer',
    description:
      'Portfolio of Libardo Enrique Argumedo Mejía — Associate Data Scientist & AI Engineer based in Valledupar, Colombia.',
  },

  profile: {
    name: 'Libardo Argumedo',
    fullName: 'Libardo Enrique Argumedo Mejía',
    role: 'Data Scientist & AI Engineer',
    city: 'Valledupar',
    timezone: 'America/Bogota',
    // Reemplaza por tu correo y teléfono reales cuando quieras publicarlo
    email: 'hello@libardoargumedo.com',
    phone: '+57 300 000 0000',
    phoneHref: 'tel:+573000000000',
    // Reemplaza este enlace cuando subas tu CV en PDF a `public/`
    resumeUrl: '/certificates/datacamp-associate-data-scientist.pdf',
    availability: 'Available for data & AI projects',
    portraitHome: '/images/portrait-libardo.jpg',
    portraitAbout: '/images/portrait-libardo.jpg',
    // Reemplaza las URLs con tus perfiles reales
    socials: [
      {
        label: 'GitHub',
        handle: '@justlebadura',
        href: 'https://github.com/justlebadura',
      },
      {
        label: 'X (Twitter)',
        handle: '@lebadura',
        href: 'https://x.com',
      },
      {
        label: 'LinkedIn',
        handle: '@libardo-argumedo',
        href: 'https://linkedin.com',
      },
    ],
  },

  home: {
    aboutLabel: 'About',
    portfolioLabel: 'Portfolio',
    contactLabel: 'Contact',
    portraitHoverTitle: 'Hey',
    stackHoverTitle: 'Stack',
    resumeLabel: 'Resume',
  },

  stackCategories: [
    {
      category: 'Data Science & AI',
      description: 'Modeling, computer vision, exploratory analysis, and LLM workflows.',
      items: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Computer Vision',
        'Jupyter Notebook',
        'Claude / LLMs',
        'Data Visualization',
      ],
    },
    {
      category: 'Full-Stack & Web',
      description: 'Production web apps, interactive dashboards, and APIs.',
      items: ['TypeScript', 'JavaScript', 'React', 'Vite', 'HTML5', 'CSS3', 'Node.js', 'SQL'],
    },
    {
      category: 'Systems & Languages',
      description: 'Low-level tooling, cryptography simulations, and language design.',
      items: ['Rust', 'Python Interpreters', 'LWE Cryptography', 'Linux', 'Bash'],
    },
    {
      category: 'Design & Workflow',
      description: 'Interface design, version control, and team collaboration.',
      items: ['Figma', 'Git', 'GitHub', 'Framer', 'Vercel'],
    },
  ],

  // Herramientas mostradas en el carrusel horizontal (marquee) del inicio.
  // Puedes usar `icon` (ruta en public/) o `svg` ('python' | 'analytics' | 'sql' | 'notion' | 'react' | 'vite').
  stack: [
    { name: 'Python', svg: 'python' },
    { name: 'Claude', icon: '/images/stack/claude.webp' },
    { name: 'Data Science', svg: 'analytics' },
    { name: 'SQL', svg: 'sql' },
    { name: 'React', svg: 'react' },
    { name: 'Vite', svg: 'vite' },
    { name: 'Figma', icon: '/images/stack/figma.webp' },
  ],

  about: {
    heading: 'About',
    // Cada elemento del arreglo se renderiza como un bloque del statement editorial
    // con efecto reveal palabra por palabra al hacer scroll.
    bio: [
      "I'm Libardo Enrique Argumedo Mejía — an Associate Data Scientist and AI Engineer based in Valledupar, Colombia.",
      'In 2024 I worked for a year as a Full-Stack Developer at A1 Developers alongside im4dev and freelanced on frontend projects with AnasPro, while also leading a university research seedbed (Semillero de Investigación) in AI and data science.',
      'Certified by DataCamp in Data Science and trained in AI Fluency through Anthropic’s Claude Academy, I also competed in MinTIC’s Datos al Ecosistema 2026 national AI challenge — bridging data rigor, bilingual (C1 Advanced) communication, and clean interfaces.',
    ],
    experienceHeading: 'Experience & Leadership',
    experience: [
      {
        role: 'Full-Stack Developer',
        organization: 'A1 Developers (with im4dev)',
        period: '2024 · 1 year',
        details:
          'Built and maintained full-stack web applications and internal platforms (A1-Developers-Hub, byteTECH, ScraperIA, SimpleEcommerce).',
      },
      {
        role: 'Freelance Frontend Developer',
        organization: 'AnasPro',
        period: 'Freelance',
        details:
          'Designed and implemented responsive frontend interfaces and interactive web experiences.',
      },
      {
        role: 'Research Seedbed Lead (Semillero de Investigación)',
        organization: 'University',
        period: 'Leadership',
        details:
          'Led a university research seedbed focused on applied AI, data science, and collaborative student projects.',
      },
    ],
    certificationsHeading: 'Certifications & Credentials',
    certifications: [
      {
        title: 'Associate Data Scientist',
        issuer: 'DataCamp',
        date: 'Dec 2026',
        badge: 'ID: DSA0019132569619',
        href: '/certificates/datacamp-associate-data-scientist.pdf',
        linkLabel: 'View PDF',
      },
      {
        title: 'AI Fluency: Framework and Foundations',
        issuer: 'Claude Academy (Anthropic)',
        date: 'Dec 2026',
        badge: 'Verified Badge',
        href: 'https://academy.claude.com/verify/40704846c26454ae68cde73df526d202',
        linkLabel: 'Verify',
      },
      {
        title: 'Datos al Ecosistema 2026 — AI for Colombia',
        issuer: 'MinTIC & Colombia Digital',
        date: 'Jul 2026',
        badge: '269 Teams · 9 Challenges',
        details:
          'National initiative developing data and AI solutions for Colombia’s digital transformation.',
      },
      {
        title: 'Digital Skills Diploma (Python & Data Analytics)',
        issuer: 'Digital House Schools',
        date: 'Nov 2025',
        badge: 'Senior Tracks PY 1',
        details:
          'Modules: Introduction to Data Analytics, Spreadsheets, Datatón, and Digital Mindset.',
        href: '/certificates/digital-house-data-analytics.pdf',
        linkLabel: 'View PDF',
      },
      {
        title: 'EF SET English Certificate — C1 Advanced',
        issuer: 'EF SET',
        date: 'Apr 2025',
        badge: '68/100 · Listening C2',
        details: 'Reading C1 Advanced (61) · Listening C2 Proficient (74).',
        href: 'https://cert.efset.org/FAvQfC',
        linkLabel: 'Verify',
      },
      {
        title: 'TOEFL Junior Standard Test — Gold',
        issuer: 'ETS',
        date: 'Sep 2025',
        badge: 'Level 5 · 880/900',
        details: 'Reading 300 · Language Form & Meaning 295 · Listening 285.',
      },
    ],
    educationHeading: 'Education',
    education: {
      degree: 'National Bilingual High School Diploma (English – Spanish)',
      institution: 'Colegio Colombo Inglés SAS',
      location: 'Valledupar, Colombia',
      date: 'Nov 2025',
    },
    portrait: '/images/portrait-libardo.jpg',
    portraitAlt: 'Libardo Argumedo studio portrait',
  },

  portfolio: {
    heading:
      'Selected projects across AI Leadership, Data Science, Cryptography, and Systems Engineering',
    projects: [
      {
        slug: 'tensor-solutions',
        title: 'Tensor Solutions S.A.S.',
        category: 'AI Leadership · Founder',
        span: 'full',
        cover: '/images/projects/tensor-solutions.svg',
        client: 'Tensor Solutions S.A.S.',
        role: 'Founder & AI Engineer',
        year: '2026',
        liveUrl: 'https://besttensor.tech',
        repoUrl: 'https://github.com/justlebadura/tensor-solutions-web',
        overview:
          'Official platform for Tensor Solutions S.A.S. (besttensor.tech), building applied AI, data systems, and software solutions for Colombia and global clients.',
        challenge:
          'Bridge cutting-edge AI engineering with practical business needs across local and international markets.',
        objective:
          'Deliver a fast, bilingual digital presence and service platform for Tensor Solutions S.A.S.',
        results:
          'Live at besttensor.tech with dual-market localization (ES/COP & EN/USD).',
        gallery: [],
      },
      {
        slug: 'invariant-regression',
        title: 'Invariant Regression & System ID',
        category: 'Data Science · Python',
        span: 'half',
        cover: '/images/projects/invariant-regression.svg',
        client: 'Research Project',
        role: 'Data Scientist & Python Developer',
        year: '2026',
        repoUrl:
          'https://github.com/justlebadura/Invariant-Regression-and-Identification-of-Systems',
        overview:
          'Python implementation of invariant regression techniques for dynamical system identification and modeling.',
        challenge:
          'Standard regression models can fail to generalize when underlying physical or dynamical invariants are ignored.',
        objective:
          'Develop a reproducible system identification workflow that preserves structural invariants.',
        results:
          'Published open-source Python repository for invariant-aware regression and system modeling.',
        gallery: [],
      },
      {
        slug: 'safeway',
        title: 'Safeway',
        category: 'Datos al Ecosistema 2026 · MinTIC',
        span: 'half',
        cover: '/images/projects/safeway.svg',
        client: 'MinTIC & Colombia Digital',
        role: 'AI & Web Developer',
        year: '2026',
        repoUrl: 'https://github.com/justlebadura/safeway',
        overview:
          'Project built for MinTIC’s Datos al Ecosistema 2026 national challenge (269 teams, 9 challenges) focused on data-driven solutions for Colombia’s digital transformation.',
        challenge:
          'Deliver an accessible, reliable solution under national competition constraints.',
        objective:
          'Combine clean web engineering with data-driven problem solving.',
        results:
          'Completed and presented as part of Datos al Ecosistema 2026.',
        gallery: [],
      },
      {
        slug: 'structural-risk-vision',
        title: 'Structural Risk Vision',
        category: 'Computer Vision · AI',
        span: 'half',
        cover: '/images/projects/structural-risk-vision.svg',
        client: 'Research Project',
        role: 'AI & Computer Vision Engineer',
        year: '2026',
        repoUrl: 'https://github.com/justlebadura/structural-risk-vision',
        overview:
          'Intelligent system for structural risk detection and assessment using Computer Vision and visual scale estimation.',
        challenge:
          'Manual structural inspections are slow, subjective, and difficult to scale consistently across infrastructure.',
        objective:
          'Build an automated vision pipeline capable of identifying structural anomalies and estimating severity using visual scale references.',
        results:
          'Delivered a reproducible Jupyter/Python computer vision workflow for automated structural risk assessment.',
        gallery: [],
      },
      {
        slug: 'lwe-red-postcuantica',
        title: 'Post-Quantum LWE Network',
        category: 'Cryptography · Python',
        span: 'half',
        cover: '/images/projects/lwe-network.svg',
        client: 'Discrete Mathematics',
        role: 'Python Developer',
        year: '2026',
        repoUrl: 'https://github.com/justlebadura/lwe-red-postcuantica',
        overview:
          'Node network simulator implementing Learning With Errors (LWE) lattice-based post-quantum encryption in Python.',
        challenge:
          'Demonstrate how lattice-based cryptography protects network communications against future quantum attacks.',
        objective:
          'Simulate key generation, encrypted message exchange, and noise handling across networked nodes.',
        results:
          'Built a working Python simulator illustrating post-quantum LWE encryption end-to-end.',
        gallery: [],
      },
      {
        slug: 'sapere',
        title: 'Sapere',
        category: 'TypeScript · Product',
        span: 'half',
        cover: '/images/projects/sapere.svg',
        client: 'Private Project',
        role: 'Product & Full-Stack Engineer',
        year: '2026',
        overview:
          'TypeScript product platform designed for structured knowledge and modern digital workflows.',
        challenge:
          'Create an intuitive, distraction-free interface that scales cleanly across devices.',
        objective:
          'Architect a type-safe TypeScript application with crisp UI and fast interactions.',
        results:
          'Built core TypeScript application architecture.',
        gallery: [],
      },
      {
        slug: 'cattleyalang',
        title: 'CattleyaLang',
        category: 'Programming Language · Python',
        span: 'half',
        cover: '/images/projects/cattleyalang.svg',
        client: 'Open Source',
        role: 'Language Designer',
        year: '2025',
        repoUrl: 'https://github.com/justlebadura/cattleyaLang',
        overview:
          'Custom programming language designed and implemented in Python.',
        challenge:
          'Explore lexing, parsing, and execution semantics from scratch.',
        objective:
          'Build a clean, readable language interpreter in Python.',
        results:
          'Published open-source interpreter on GitHub.',
        gallery: [],
      },
    ],
  },

  contact: {
    heading:
      "If you prefer not to fill out forms, feel free to email me directly and let's talk about the next big thing!",
    services: [
      'Data Analysis & Visualization',
      'Machine Learning & AI Solutions',
      'Python Automation & Pipelines',
      'Web Apps & Dashboards',
    ],
    budgets: ['$1k – $5k', '$5k – $10k', '$10k – $20k', '> $20k'],
    // Pega aquí tu URL de Formspree o Web3Forms para enviar correos reales.
    // Si lo dejas vacío, el formulario valida y muestra un botón mailto: listo para usar.
    formEndpoint: '',
  },
};
