window.RESUME_VARIANT_PRESETS = {
  fs: {
    title: 'Senior Full-Stack Engineer',
    profile:
      'Full-stack engineer with experience building production web applications, internal tools, and automation workflows across frontend, backend, and cloud delivery.',
    experience: [
      {
        id: 'fs_exp_1',
        enabled: true,
        company: 'Northstar Labs',
        role: 'Senior Full-Stack Engineer',
        meta: '2023 - Present  |  Austin, TX',
        bullets: [
          'Built product features across React, Node.js, and PostgreSQL for customer-facing operations software.',
          'Improved delivery speed by standardizing reusable frontend and backend patterns across multiple features.',
        ],
      },
    ],
    projects: [
      {
        id: 'fs_proj_1',
        enabled: true,
        name: 'OpsPilot',
        meta: 'React · Node.js · PostgreSQL · Redis',
        bullets: [
          'Created an internal workflow platform for approvals, reporting, and audit visibility.',
          'Designed reusable data flows and UI primitives to support rapid iteration.',
        ],
      },
    ],
    keySkills: 'React · Node.js · TypeScript · PostgreSQL · REST APIs · System Design',
    skills: [
      { id: 'fs_skill_1', enabled: true, category: 'Frontend', value: 'React, TypeScript, Vite, CSS' },
      { id: 'fs_skill_2', enabled: true, category: 'Backend', value: 'Node.js, Express, PostgreSQL, Redis' },
    ],
    ossBullets: ['Maintains small open-source experiments in UI tooling and developer workflow automation.'],
    notes: 'Demo preset for a generalist full-stack engineering profile.',
    customSections: {},
    sections: [
      { id: 'profile', key: 'profile', label: 'Profile', type: 'builtin' },
      { id: 'experience', key: 'experience', label: 'Experience', type: 'builtin' },
      { id: 'projects', key: 'projects', label: 'Projects', type: 'builtin' },
      { id: 'skills', key: 'skills', label: 'Technical Skills', type: 'builtin' },
      { id: 'ossBullets', key: 'ossBullets', label: 'Notes Bullets', type: 'builtin' },
      { id: 'notes', key: 'notes', label: 'Notes', type: 'builtin' },
      { id: 'education', key: 'education', label: 'Education', type: 'builtin' },
      { id: 'contact', key: 'contact', label: 'Contact', type: 'builtin' },
    ],
  },
  cold: {
    title: 'Software Engineer',
    profile:
      'Software engineer focused on shipping dependable product features, simplifying operational complexity, and improving maintainability across modern web stacks.',
    experience: [
      {
        id: 'cold_exp_1',
        enabled: true,
        company: 'BrightPeak Studio',
        role: 'Software Engineer',
        meta: '2021 - Present  |  Remote',
        bullets: [
          'Built customer and admin features across a TypeScript web stack for multiple client-facing products.',
          'Reduced manual work through automation and clearer data flows for internal teams.',
        ],
      },
    ],
    projects: [
      {
        id: 'cold_proj_1',
        enabled: true,
        name: 'Metrics Console',
        meta: 'Next.js · Node.js · PostgreSQL',
        bullets: [
          'Built a reporting interface that consolidated operational metrics from multiple sources.',
        ],
      },
    ],
    keySkills: 'TypeScript · React · Node.js · PostgreSQL · APIs · Automation',
    skills: [
      { id: 'cold_skill_1', enabled: true, category: 'Core', value: 'TypeScript, React, Node.js, SQL' },
    ],
    ossBullets: ['Demo preset for a concise software engineering resume.'],
    notes: 'Good starter for general software roles.',
    customSections: {},
  },
  warm: {
    title: 'Software Developer & Systems Architect',
    profile:
      'Developer with a product-minded approach to system design, implementation, and collaboration across engineering, design, and operations.',
    experience: [
      {
        id: 'warm_exp_1',
        enabled: true,
        company: 'Maple Systems',
        role: 'Product Engineer',
        meta: '2022 - Present  |  Hybrid',
        bullets: [
          'Worked across product planning, UI implementation, backend APIs, and release support.',
        ],
      },
    ],
    projects: [
      {
        id: 'warm_proj_1',
        enabled: true,
        name: 'Client Workspace',
        meta: 'React · Express · PostgreSQL',
        bullets: ['Designed and shipped collaboration features for account and project management workflows.'],
      },
    ],
    keySkills: 'Product Engineering · React · Backend APIs · System Design',
    skills: [{ id: 'warm_skill_1', enabled: true, category: 'Stack', value: 'React, Express, SQL, UX Collaboration' }],
    ossBullets: ['Demo preset with slightly warmer product-oriented positioning.'],
    notes: 'Useful for product engineering and systems roles.',
    customSections: {},
  },
  flutter: {
    title: 'Flutter Developer & Full-Stack Engineer',
    profile:
      'Engineer building mobile and web products with Flutter, backend APIs, and supporting infrastructure for small teams and startups.',
    experience: [
      {
        id: 'flutter_exp_1',
        enabled: true,
        company: 'Bluebird Apps',
        role: 'Flutter Engineer',
        meta: '2022 - Present  |  Remote',
        bullets: [
          'Built mobile features, reusable UI components, and API integrations for a cross-platform product.',
        ],
      },
    ],
    projects: [
      {
        id: 'flutter_proj_1',
        enabled: true,
        name: 'Field Tracker',
        meta: 'Flutter · Firebase · Node.js',
        bullets: ['Created a mobile workflow app for field updates, syncing, and dashboard reporting.'],
      },
    ],
    keySkills: 'Flutter · Dart · Firebase · REST APIs · Node.js',
    skills: [{ id: 'flutter_skill_1', enabled: true, category: 'Mobile', value: 'Flutter, Dart, Firebase, App UI' }],
    ossBullets: ['Demo preset for mobile-heavy roles.'],
    notes: 'Use this for Flutter-oriented applications.',
    customSections: {},
  },
  ai: {
    title: 'Senior Full-Stack Engineer - AI & Data Platforms',
    profile:
      'Engineer working on AI-assisted workflows, backend systems, and internal platforms that combine product UX with structured automation.',
    experience: [
      {
        id: 'ai_exp_1',
        enabled: true,
        company: 'Signal River',
        role: 'Platform Engineer',
        meta: '2023 - Present  |  Remote',
        bullets: [
          'Built backend services and operator tooling for AI-assisted data review workflows.',
          'Improved reliability and visibility for queued jobs, evaluation pipelines, and admin experiences.',
        ],
      },
    ],
    projects: [
      {
        id: 'ai_proj_1',
        enabled: true,
        name: 'Review Copilot',
        meta: 'Node.js · Python · PostgreSQL · LLM tooling',
        bullets: ['Built internal tooling for structured content review, task routing, and audit-friendly summaries.'],
      },
    ],
    keySkills: 'Platform Engineering · APIs · Automation · AI Workflows · Data Systems',
    skills: [{ id: 'ai_skill_1', enabled: true, category: 'Platform', value: 'Node.js, Python, PostgreSQL, Queueing, LLM Ops' }],
    ossBullets: ['Demo preset for AI-adjacent engineering roles without tying to a specific vendor stack.'],
    notes: 'Useful for AI platform, infra, and data workflow applications.',
    customSections: {},
  },
  wp: {
    title: 'WordPress Plugin Developer & Full-Stack Engineer',
    profile:
      'Developer with experience extending CMS platforms, building custom plugins, and supporting business workflows with pragmatic full-stack engineering.',
    experience: [
      {
        id: 'wp_exp_1',
        enabled: true,
        company: 'Canvas Digital',
        role: 'Full-Stack Developer',
        meta: '2021 - Present  |  Remote',
        bullets: [
          'Built custom CMS functionality, dashboard tools, and integrations for content and operations teams.',
        ],
      },
    ],
    projects: [
      {
        id: 'wp_proj_1',
        enabled: true,
        name: 'Content Sync Toolkit',
        meta: 'WordPress · PHP · MySQL · Admin UI',
        bullets: ['Implemented plugin-based workflows for import, content review, and dashboard reporting.'],
      },
    ],
    keySkills: 'PHP · WordPress · MySQL · Admin Interfaces · Custom Integrations',
    skills: [{ id: 'wp_skill_1', enabled: true, category: 'CMS', value: 'PHP, WordPress, MySQL, Admin UI' }],
    ossBullets: ['Demo preset for CMS and plugin-oriented work.'],
    notes: 'Good starting point for WordPress-focused proposals.',
    customSections: {},
  },
  upwork: {
    title: 'Senior Full-Stack Engineer - AI & Data Platforms',
    profile:
      'Pragmatic engineer for contract and freelance work spanning product delivery, backend systems, operations tooling, and AI-assisted workflows.',
    experience: [
      {
        id: 'upwork_exp_1',
        enabled: true,
        company: 'Independent Consulting',
        role: 'Freelance Engineer',
        meta: '2022 - Present  |  Remote',
        bullets: [
          'Delivered web applications, dashboards, and workflow automation for small teams and client projects.',
          'Worked end-to-end from scoping and architecture through implementation and deployment.',
        ],
      },
    ],
    projects: [
      {
        id: 'upwork_proj_1',
        enabled: true,
        name: 'Client Ops Dashboard',
        meta: 'React · Node.js · PostgreSQL',
        bullets: ['Built a contract delivery dashboard for approvals, reporting, and status visibility.'],
      },
    ],
    keySkills: 'Freelance Delivery · React · Node.js · APIs · Automation · Communication',
    skills: [{ id: 'upwork_skill_1', enabled: true, category: 'Delivery', value: 'Scoping, Communication, React, Node.js, SQL' }],
    ossBullets: ['Demo preset positioned for freelance marketplaces and independent consulting work.'],
    notes: 'Use for Upwork-style applications and client proposals.',
    customSections: {},
  },
};
