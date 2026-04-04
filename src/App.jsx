import { useEffect, useMemo, useState } from 'react';
import { browserPdfPresets, renderPdfInBrowser } from './pdf-presets/index.js';

const STORAGE_KEY = 'resume_builder_react_state';
const ONBOARDING_KEY = 'resume_variant_builder_onboarding_seen';
const DEFAULT_SETTINGS = {
  accentColor: '#2E7D32',
  pdfPreset: 'classic',
  personalized: false,
};
const MASTER_PRESET_KEY = 'master';
const BUILTIN_PRESET_KEYS = ['fs', 'ai'];
const DEFAULT_NAME = 'Alex Morgan';
const CONTACT = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phone: '+1 (555) 010-2048',
  location: 'Austin, TX',
  github: 'github.com/alexmorgan-dev',
  linkedin: 'linkedin.com/in/alexmorgan-dev',
};
const EDUCATION = 'B.S. in Information Systems — North Valley University  |  2018 - 2022';
const PRESET_TITLES = {
  fs: 'Senior Full-Stack Engineer',
  ai: 'Senior Full-Stack Engineer - AI & Data Platforms',
};
const SECTION_TITLES = {
  profile: 'Profile',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Technical Skills',
  ossBullets: 'Notes Bullets',
  notes: 'Notes',
  education: 'Education',
  contact: 'Contact',
};

function createDefaultSections() {
  return Object.entries(SECTION_TITLES).map(([key, label]) => ({
    id: key,
    key,
    label,
    type: 'builtin',
  }));
}

function createDemoData() {
  return {
    contact: clone(CONTACT),
    education: EDUCATION,
    profile:
      'Full-stack software engineer with experience building web platforms, internal tools, and AI-assisted workflows across product, infrastructure, and automation.',
    experience: [
      {
        id: 'demo_exp_1',
        enabled: true,
        company: 'Northstar Labs',
        role: 'Senior Full-Stack Engineer',
        meta: '2023 - Present  |  Austin, TX',
        bullets: [
          'Built customer-facing React and Node.js features for a workflow platform used by operations teams.',
          'Improved reliability of background jobs and API integrations by redesigning retry logic and observability.',
          'Partnered with product and design to translate ambiguous requirements into shippable technical plans.',
        ],
      },
      {
        id: 'demo_exp_2',
        enabled: true,
        company: 'BrightPeak Studio',
        role: 'Software Engineer',
        meta: '2021 - 2023  |  Remote',
        bullets: [
          'Developed internal dashboards and client microsites with React, TypeScript, and PostgreSQL.',
          'Reduced manual reporting time by automating CSV ingestion and scheduled exports for business teams.',
        ],
      },
    ],
    projects: [
      {
        id: 'demo_proj_1',
        enabled: true,
        name: 'OpsPilot',
        meta: 'React · Node.js · PostgreSQL · Redis',
        bullets: [
          'Built a lightweight operations dashboard for approvals, audit trails, and queue visibility.',
          'Designed reusable UI patterns and shared data-fetching utilities to speed up feature delivery.',
        ],
      },
      {
        id: 'demo_proj_2',
        enabled: true,
        name: 'Resume Forge Demo',
        meta: 'React · Express · PDFKit',
        bullets: [
          'Created a customizable resume builder with variant management, import/export, and PDF layouts.',
          'Added preset-driven rendering to support open-source contributions for new PDF designs.',
        ],
      },
    ],
    keySkills:
      'JavaScript · TypeScript · React · Node.js · PostgreSQL · REST APIs · System Design · Product Engineering',
    skills: [
      {
        id: 'demo_skill_1',
        enabled: true,
        category: 'Frontend',
        value: 'React, TypeScript, Vite, HTML, CSS',
      },
      {
        id: 'demo_skill_2',
        enabled: true,
        category: 'Backend',
        value: 'Node.js, Express, PostgreSQL, Redis, API Design',
      },
      {
        id: 'demo_skill_3',
        enabled: true,
        category: 'Workflow',
        value: 'Product Development, Debugging, Automation, Developer Tooling',
      },
    ],
    ossBullets: [
      'Maintains small open-source utilities focused on developer workflow and content tooling.',
      'Interested in accessible UI systems, pragmatic backend design, and automation-first product work.',
    ],
    notes:
      'This is demo content intended to show the editor structure. Replace sections, bullets, and contact details with your own resume information.',
    customSections: {},
  };
}

function clone(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}

function buildPresetFromData(data, title, sections = createDefaultSections()) {
  return {
    title,
    contact: clone(data.contact),
    education: data.education,
    profile: data.profile,
    experience: clone(data.experience),
    projects: clone(data.projects),
    keySkills: data.keySkills,
    skills: clone(data.skills),
    ossBullets: clone(data.ossBullets),
    notes: data.notes,
    customSections: clone(data.customSections),
    sections: clone(sections),
  };
}

function normalizeName(value) {
  return String(value || '').trim().replace(/\.pdf$/i, '');
}

function stringValue(value, fallback = 'NA') {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed || fallback;
  }
  if (value === null || value === undefined) return fallback;
  return String(value);
}

function normalizeBullets(value) {
  if (Array.isArray(value) && value.length) {
    return value.map((item) => stringValue(item));
  }
  if (typeof value === 'string' && value.trim()) {
    return [value.trim()];
  }
  return ['NA'];
}

function createImportTemplate() {
  return {
    name: 'Role Headline (e.g. Senior Full-Stack Engineer)',
    contact: {
      name: 'Person Name',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      github: 'GitHub URL',
      linkedin: 'LinkedIn URL',
    },
    education: 'NA',
    profile: 'NA',
    experience: [
      {
        enabled: true,
        company: 'NA',
        role: 'NA',
        meta: 'NA',
        bullets: ['NA'],
      },
    ],
    projects: [
      {
        enabled: true,
        name: 'NA',
        meta: 'NA',
        bullets: ['NA'],
      },
    ],
    keySkills: 'NA',
    skills: [
      {
        enabled: true,
        category: 'NA',
        value: 'NA',
      },
    ],
    noteBullets: ['NA'],
    notes: 'NA',
    customSections: {},
  };
}

function buildImportPrompt(template) {
  return [
    'You are filling structured JSON for an online resume builder import.',
    'A resume PDF or master resume text will be provided separately by the user.',
    'Do not rewrite, embellish, improve, summarize, or modify the resume in any way.',
    'Only map the resume content into the JSON fields exactly as provided below.',
    'This imported JSON will be used to create multiple resume variants later, so preserve the original information faithfully.',
    'Return valid JSON only.',
    'Do not add extra keys.',
    'Keep booleans and arrays in the same shape as the template.',
    'Use "NA" anywhere information is missing, unclear, or not applicable.',
    'For bullets, keep them as concise factual bullet strings from the resume.',
    'For customSections, only include them when the resume has a clearly separate section not covered by the built-in fields.',
    'The field "name" is the target resume headline or title for this import.',
    'The field "notes" is plain notes text.',
    'The field "noteBullets" is a bullet-list notes section.',
    '',
    '## Multi-Preset Support',
    'Generate multiple resume versions only if the user has provided multiple resume sources (e.g. a Flutter version and a Backend version) or has explicitly asked to create specific variations.',
    'In such cases, wrap them in a top-level "presets" object like this:',
    '```json',
    '{',
    '  "presets": {',
    '    "master": { ... first resume ... },',
    '    "flutter": { ... second resume ... }',
    '  }',
    '}',
    '```',
    'Otherwise, if only one resume version is provided, return a single flat resume object mapping that content directly.',
    '',
    'Markdown mapping guide:',
    '',
    '# Resume Builder Import Shape',
    '',
    'The imported JSON maps into the builder like this:',
    '',
    '- `name` -> resume headline/title (e.g. "Senior Full-Stack Engineer")',
    '- `contact` -> contact info (including `name` for the person\'s full name, plus email, phone, location, github, linkedin)',
    '- `education` -> education section',
    '- `profile` -> profile summary section',
    '- `experience[]` -> experience cards',
    '- `projects[]` -> project cards',
    '- `keySkills` -> intro text for skills',
    '- `skills[]` -> structured skill rows',
    '- `noteBullets[]` -> bullet-based notes section',
    '- `notes` -> plain text notes section',
    '- `customSections` -> extra user-defined sections if needed',
    '',
    '## Experience item',
    '',
    '- `company` -> company/client name',
    '- `role` -> role title',
    '- `meta` -> date/location/context line',
    '- `bullets[]` -> factual accomplishment bullets',
    '',
    '## Project item',
    '',
    '- `name` -> project name',
    '- `meta` -> stack/context line',
    '- `bullets[]` -> factual bullets',
    '',
    '## Rules for the LLM',
    '',
    '- Do not rewrite or improve the resume',
    '- Only map source content into this structure',
    '- Leave `NA` where information is missing or not applicable',
    '- Return valid JSON only for import',
    '',
    'JSON template:',
    JSON.stringify(template, null, 2),
  ].join('\n');
}

function normalizeImportedResume(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const customSectionEntries = Object.entries(source.customSections || {}).filter(([, value]) => value && typeof value === 'object');
  const customSections = {};
  const customSectionDefs = [];

  customSectionEntries.forEach(([key, value], index) => {
    const slug = normalizeName(key).replace(/[^a-z0-9_-]+/gi, '_') || `custom_import_${index + 1}`;
    const id = `custom_import_${slug}_${index + 1}`;
    customSections[id] = {
      body: stringValue(value.body),
    };
    customSectionDefs.push({
      id,
      key: id,
      label: stringValue(value.label, 'Custom Section'),
      type: 'custom',
    });
  });

  return {
    title: stringValue(source.name ?? source.title, PRESET_TITLES.fs),
    data: {
      contact: {
        name: stringValue(source.contact?.name ?? source.contact?.fullName),
        email: stringValue(source.contact?.email),
        phone: stringValue(source.contact?.phone),
        location: stringValue(source.contact?.location),
        github: stringValue(source.contact?.github),
        linkedin: stringValue(source.contact?.linkedin),
      },
      education: stringValue(source.education),
      profile: stringValue(source.profile),
      experience: Array.isArray(source.experience) && source.experience.length
        ? source.experience.map((item, index) => ({
            id: item?.id || `exp_import_${index}_${Date.now()}`,
            enabled: item?.enabled !== false,
            company: stringValue(item?.company),
            role: stringValue(item?.role),
            meta: stringValue(item?.meta),
            bullets: normalizeBullets(item?.bullets),
          }))
        : [],
      projects: Array.isArray(source.projects) && source.projects.length
        ? source.projects.map((item, index) => ({
            id: item?.id || `proj_import_${index}_${Date.now()}`,
            enabled: item?.enabled !== false,
            name: stringValue(item?.name),
            meta: stringValue(item?.meta),
            bullets: normalizeBullets(item?.bullets),
          }))
        : [],
      keySkills: stringValue(source.keySkills),
      skills: Array.isArray(source.skills) && source.skills.length
        ? source.skills.map((item, index) => ({
            id: item?.id || `skill_import_${index}_${Date.now()}`,
            enabled: item?.enabled !== false,
            category: stringValue(item?.category),
            value: stringValue(item?.value),
          }))
        : [],
      ossBullets: normalizeBullets(source.noteBullets ?? source.ossBullets),
      notes: stringValue(source.notes ?? source.batliwale),
      customSections,
    },
    sections: [...createDefaultSections(), ...customSectionDefs],
  };
}

function normalizeImportedBundle(raw) {
  const customPresets = raw?.customPresets && typeof raw.customPresets === 'object' ? raw.customPresets : {};
  const currentPreset = stringValue(raw?.currentPreset, MASTER_PRESET_KEY);
  const data = raw?.data && typeof raw.data === 'object'
    ? {
        contact: {
          name: stringValue(raw.data.contact?.name),
          email: stringValue(raw.data.contact?.email),
          phone: stringValue(raw.data.contact?.phone),
          location: stringValue(raw.data.contact?.location),
          github: stringValue(raw.data.contact?.github),
          linkedin: stringValue(raw.data.contact?.linkedin),
        },
        education: stringValue(raw.data.education),
        profile: stringValue(raw.data.profile),
        experience: Array.isArray(raw.data.experience) ? raw.data.experience : [],
        projects: Array.isArray(raw.data.projects) ? raw.data.projects : [],
        keySkills: stringValue(raw.data.keySkills),
        skills: Array.isArray(raw.data.skills) ? raw.data.skills : [],
        ossBullets: Array.isArray(raw.data.ossBullets) ? raw.data.ossBullets : [],
        notes: stringValue(raw.data.notes, ''),
        customSections: raw.data.customSections && typeof raw.data.customSections === 'object' ? raw.data.customSections : {},
      }
    : createDataFromPreset(currentPreset, customPresets);
  const sections = Array.isArray(raw?.sections) && raw.sections.length ? raw.sections : createSectionsFromPreset(currentPreset, customPresets);

  return {
    customPresets,
    currentPreset,
    currentSection: stringValue(raw?.currentSection, sections[0]?.id || 'profile'),
    data,
    sections,
    outputName: stringValue(raw?.outputName, 'resume_export'),
    settings: {
      ...DEFAULT_SETTINGS,
      ...(raw?.settings && typeof raw.settings === 'object' ? raw.settings : {}),
    },
  };
}

function getPresetMap(customPresets = {}) {
  return {
    ...(window.RESUME_VARIANT_PRESETS || {}),
    ...customPresets,
  };
}

function titleForPreset(key, customPresets = {}) {
  return customPresets[key]?.title || PRESET_TITLES[key] || PRESET_TITLES.fs;
}

function createDataFromPreset(key, customPresets = {}) {
  const presets = getPresetMap(customPresets);
  const preset = clone(presets[key] || presets.fs);
  return {
    contact: preset.contact ? clone(preset.contact) : clone(CONTACT),
    education: preset.education !== undefined ? preset.education : EDUCATION,
    profile: preset.profile || '',
    experience: preset.experience || [],
    projects: preset.projects || [],
    keySkills: preset.keySkills || '',
    skills: preset.skills || [],
    ossBullets: preset.ossBullets || [],
    notes: preset.notes || preset.batliwale || '',
    customSections: preset.customSections || {},
  };
}

function createSectionsFromPreset(key, customPresets = {}) {
  const presets = getPresetMap(customPresets);
  const preset = presets[key];
  return clone(preset?.sections || createDefaultSections());
}

function App() {
  const hasSeenOnboarding = useMemo(() => {
    try {
      return localStorage.getItem(ONBOARDING_KEY) === '1';
    } catch {
      return true;
    }
  }, []);
  const initialState = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, []);

  const initialData = initialState?.data || createDemoData();
  const initialCustomPresets = useMemo(() => {
    const existing = initialState?.customPresets || {};
    if (existing[MASTER_PRESET_KEY]) return existing;
    return {
      ...existing,
      [MASTER_PRESET_KEY]: buildPresetFromData(
        initialData,
        titleForPreset(initialState?.currentPreset || 'fs', existing),
        initialState?.sections || createDefaultSections()
      ),
    };
  }, [initialData, initialState]);

  const [customPresets, setCustomPresets] = useState(initialCustomPresets);
  const [currentPreset, setCurrentPreset] = useState(initialState?.currentPreset || MASTER_PRESET_KEY);
  const [presetSelection, setPresetSelection] = useState(initialState?.currentPreset || MASTER_PRESET_KEY);
  const [currentSection, setCurrentSection] = useState(initialState?.currentSection || 'profile');
  const [sections, setSections] = useState(initialState?.sections || createDefaultSections());
  const [data, setData] = useState(initialState?.data || createDemoData());
  const [outputName, setOutputName] = useState(initialState?.outputName || 'resume_variant_builder_export');
  const [settings, setSettings] = useState(initialState?.settings || DEFAULT_SETTINGS);
  const [status, setStatus] = useState({ message: '', tone: '' });
  const [exportDialog, setExportDialog] = useState({ open: false, fileName: '' });
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [settingsPage, setSettingsPage] = useState('general');
  const [importPayload, setImportPayload] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [draggedSectionId, setDraggedSectionId] = useState(null);
  const [draggedBullet, setDraggedBullet] = useState(null);
  const [pdfPresets, setPdfPresets] = useState(browserPdfPresets);
  const [showOnboarding, setShowOnboarding] = useState(!hasSeenOnboarding);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const importTemplate = useMemo(() => createImportTemplate(), []);
  const importPrompt = useMemo(() => buildImportPrompt(importTemplate), [importTemplate]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        customPresets,
        currentPreset,
        currentSection,
        sections,
        data,
        outputName,
        settings,
      })
    );
  }, [customPresets, currentPreset, currentSection, sections, data, outputName, settings]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', settings.accentColor || DEFAULT_SETTINGS.accentColor);
  }, [settings.accentColor]);

  useEffect(() => {
    setPresetSelection(currentPreset);
  }, [currentPreset]);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (!reg) return;
        reg.onupdatefound = () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.onstatechange = () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              if (window.confirm('New version available! Reload to update?')) {
                window.location.reload();
              }
            }
          };
        };
      });
    }
  }, []);

  useEffect(() => {
    setPdfPresets(browserPdfPresets);
    if (!browserPdfPresets.some((item) => item.id === settings.pdfPreset)) {
      setSettings((prev) => ({ ...prev, pdfPreset: browserPdfPresets[0]?.id || DEFAULT_SETTINGS.pdfPreset }));
    }
  }, []);



  const presetOptions = useMemo(() => {
    const customKeys = Object.keys(customPresets)
      .filter((key) => !BUILTIN_PRESET_KEYS.includes(key) && key !== MASTER_PRESET_KEY)
      .sort();
    const builtins = settings.personalized ? [] : BUILTIN_PRESET_KEYS;
    return [MASTER_PRESET_KEY, ...builtins, ...customKeys];
  }, [customPresets, settings.personalized]);

  function updateData(updater) {
    setData((prev) => updater(clone(prev)));
  }

  function saveCurrentAsPreset(name) {
    const presetName = normalizeName(name);
    if (!presetName) return '';
    const nextPreset = buildPresetFromData(data, titleForPreset(currentPreset, customPresets), sections);
    setCustomPresets((prev) => ({ ...prev, [presetName]: nextPreset }));
    setCurrentPreset(presetName);
    setPresetSelection(presetName);
    return presetName;
  }

  function loadPreset(key) {
    if (!getPresetMap(customPresets)[key]) return;
    if (!window.confirm(`Replace the editor data with the "${key}" preset?`)) return;
    setCurrentPreset(key);
    setPresetSelection(key);
    setSections(createSectionsFromPreset(key, customPresets));
    setData(createDataFromPreset(key, customPresets));
    setStatus({ message: `Loaded ${key} preset`, tone: 'ok' });
  }

  function savePreset() {
    if (BUILTIN_PRESET_KEYS.includes(currentPreset) || currentPreset === MASTER_PRESET_KEY) {
      return savePresetAs();
    }
    const savedPresetName = saveCurrentAsPreset(currentPreset);
    setStatus({ message: `Updated preset "${savedPresetName}"`, tone: 'ok' });
  }

  function savePresetAs() {
    const isSpecial = BUILTIN_PRESET_KEYS.includes(currentPreset) || currentPreset === MASTER_PRESET_KEY;
    const suggestedName = isSpecial
      ? currentPreset === MASTER_PRESET_KEY
        ? 'master'
        : normalizeName(outputName) || currentPreset
      : `${currentPreset}_variant`;
    const nextName = window.prompt('Save preset as', suggestedName);
    if (nextName === null) return;
    const savedPresetName = saveCurrentAsPreset(nextName);
    if (!savedPresetName) {
      setStatus({ message: 'Preset name is required', tone: 'err' });
      return;
    }
    setStatus({ message: `Created preset "${savedPresetName}"`, tone: 'ok' });
  }

  function activeSection() {
    return sections.find((section) => section.id === currentSection) || sections[0];
  }

  function renameSection(sectionId) {
    const section = sections.find((item) => item.id === sectionId);
    if (!section) return;
    const nextLabel = window.prompt('Rename section', section.label);
    if (nextLabel === null) return;
    const trimmed = nextLabel.trim();
    if (!trimmed) return;
    setSections((prev) => prev.map((item) => (item.id === sectionId ? { ...item, label: trimmed } : item)));
  }

  function addSection() {
    const label = window.prompt('Section name', 'New Section');
    if (!label) return;
    const id = `custom_${Date.now()}`;
    setSections((prev) => [...prev, { id, key: id, label: label.trim(), type: 'custom' }]);
    updateData((draft) => {
      draft.customSections[id] = { body: '' };
      return draft;
    });
    setCurrentSection(id);
  }

  function deleteSection(sectionId) {
    const section = sections.find((item) => item.id === sectionId);
    if (!section) return;
    if (!window.confirm(`Delete section "${section.label}"?`)) return;
    const nextSections = sections.filter((item) => item.id !== sectionId);
    if (!nextSections.length) {
      setStatus({ message: 'At least one section must remain', tone: 'err' });
      return;
    }
    setSections(nextSections);
    if (section.type === 'custom') {
      updateData((draft) => {
        delete draft.customSections[sectionId];
        return draft;
      });
    }
    if (currentSection === sectionId) {
      setCurrentSection(nextSections[0]?.id || nextSections[0]?.key || 'profile');
    }
  }

  function moveSection(sectionId, targetId) {
    if (!sectionId || !targetId || sectionId === targetId) return;
    setSections((prev) => {
      const fromIndex = prev.findIndex((section) => section.id === sectionId);
      const toIndex = prev.findIndex((section) => section.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }

  function moveItem(type, index, delta) {
    updateData((draft) => {
      const nextIndex = index + delta;
      if (nextIndex < 0 || nextIndex >= draft[type].length) return draft;
      const [item] = draft[type].splice(index, 1);
      draft[type].splice(nextIndex, 0, item);
      return draft;
    });
  }

  function moveBullet(listType, itemIndex, fromIndex, toIndex) {
    updateData((draft) => {
      const bullets = listType === 'ossBullets' ? draft.ossBullets : draft[listType][itemIndex].bullets;
      if (!bullets || fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= bullets.length || toIndex >= bullets.length) {
        return draft;
      }
      const [moved] = bullets.splice(fromIndex, 1);
      bullets.splice(toIndex, 0, moved);
      return draft;
    });
  }

  async function copyText(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus({ message: `${label} copied`, tone: 'ok' });
    } catch {
      setStatus({ message: `Could not copy ${label.toLowerCase()}`, tone: 'err' });
    }
  }

  function exportAllPresets() {
    try {
      const bundle = {
        type: 'resume-builder-export',
        version: 1,
        exportedAt: new Date().toISOString(),
        customPresets,
        currentPreset,
        currentSection,
        data,
        sections,
        outputName,
        settings,
      };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      const exportName = normalizeName(data.contact.name) || 'resume_variant_builder_export';
      anchor.download = `${exportName}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus({ message: 'Exported presets JSON', tone: 'ok' });
    } catch (error) {
      setStatus({ message: `Export failed: ${error.message}`, tone: 'err' });
    }
  }

  function importFromJson() {
    try {
      const parsed = JSON.parse(importPayload);

      // 1. Full bundle import
      if (parsed?.type === 'resume-builder-export') {
        const bundle = normalizeImportedBundle(parsed);
        setCustomPresets(bundle.customPresets);
        setCurrentPreset(bundle.currentPreset);
        setPresetSelection(bundle.currentPreset);
        setCurrentSection(bundle.currentSection);
        setData(bundle.data);
        setSections(bundle.sections);
        setOutputName(bundle.outputName);
        setSettings({ ...bundle.settings, personalized: true });
        finishImport('Imported presets bundle');
        return;
      }

      // 2. Multi-preset import via AI
      if (parsed?.presets && typeof parsed.presets === 'object') {
        const entries = Object.entries(parsed.presets);
        const newPresets = {};
        entries.forEach(([key, val]) => {
          const norm = normalizeImportedResume(val);
          newPresets[key] = buildPresetFromData(norm.data, norm.title, norm.sections);
        });
        setCustomPresets(newPresets);
        const firstKey = entries.some(([k]) => k === MASTER_PRESET_KEY) ? MASTER_PRESET_KEY : entries[0][0];
        const initial = normalizeImportedResume(parsed.presets[firstKey]);
        setData(initial.data);
        setSections(initial.sections);
        setCurrentPreset(firstKey);
        setPresetSelection(firstKey);
        setSettings((prev) => ({ ...prev, personalized: true }));
        finishImport('Imported multiple variants');
        return;
      }

      // 3. Single resume import via AI
      const imported = normalizeImportedResume(parsed);
      setData(imported.data);
      setSections(imported.sections);
      setCurrentSection('profile');
      setCustomPresets({
        [MASTER_PRESET_KEY]: buildPresetFromData(imported.data, imported.title, imported.sections),
      });
      setCurrentPreset(MASTER_PRESET_KEY);
      setPresetSelection(MASTER_PRESET_KEY);
      setSettings((prev) => ({ ...prev, personalized: true }));
      finishImport('Imported resume JSON');
    } catch (error) {
      setStatus({ message: `Import failed: ${error.message}`, tone: 'err' });
    }
  }

  function finishImport(msg) {
    setImportPayload('');
    setSettingsDialogOpen(false);
    setSettingsPage('general');
    setStatus({ message: msg, tone: 'ok' });
  }

  function finishOnboarding(openImport = false) {
    try {
      localStorage.setItem(ONBOARDING_KEY, '1');
    } catch {
      // ignore localStorage failures
    }
    setShowOnboarding(false);
    setOnboardingStep(0);
    if (openImport) {
      setSettingsPage('import');
      setSettingsDialogOpen(true);
    }
  }

  function renderList(type) {
    const items = data[type];
    const isExperience = type === 'experience';
    const nameKey = isExperience ? 'company' : 'name';

    return (
      <div className="panel">
        <p className="sectionHint">
          {items.filter((item) => item.enabled).length} of {items.length} enabled
        </p>
        {items.map((item, index) => (
          <div className="card" key={item.id || `${type}-${index}`}>
            <div className="cardHead">
              <div className="cardInfo">
                <div className="cardName">{item[nameKey] || 'Untitled'}</div>
                <div className="cardSub">{isExperience ? item.role : item.meta}</div>
                {isExperience && item.meta ? <div className="cardMeta">{item.meta}</div> : null}
                {item.bullets?.length ? (
                  <ul className="cardPreviewList">
                    {item.bullets.map((bullet, bulletIndex) => (
                      <li key={`${item.id || type}-${bulletIndex}`}>{bullet || 'NA'}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <label className="toggleLabel">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(event) =>
                    updateData((draft) => {
                      draft[type][index].enabled = event.target.checked;
                      return draft;
                    })
                  }
                />
                include
              </label>
              <button className="miniBtn" onClick={() => moveItem(type, index, -1)}>↑</button>
              <button className="miniBtn" onClick={() => moveItem(type, index, 1)}>↓</button>
              <button
                className="miniBtn danger"
                onClick={() =>
                  updateData((draft) => {
                    draft[type].splice(index, 1);
                    return draft;
                  })
                }
              >
                Delete
              </button>
            </div>
            <div className="cardBody">
              {isExperience ? (
                <>
                  <Field
                    label="Company"
                    value={item.company}
                    onChange={(value) =>
                      updateData((draft) => {
                        draft.experience[index].company = value;
                        return draft;
                      })
                    }
                  />
                  <Field
                    label="Role"
                    value={item.role}
                    onChange={(value) =>
                      updateData((draft) => {
                        draft.experience[index].role = value;
                        return draft;
                      })
                    }
                  />
                  <Field
                    label="Meta"
                    value={item.meta}
                    onChange={(value) =>
                      updateData((draft) => {
                        draft.experience[index].meta = value;
                        return draft;
                      })
                    }
                  />
                </>
              ) : (
                <>
                  <Field
                    label="Project Name"
                    value={item.name}
                    onChange={(value) =>
                      updateData((draft) => {
                        draft.projects[index].name = value;
                        return draft;
                      })
                    }
                  />
                  <Field
                    label="Meta"
                    value={item.meta}
                    multiline
                    onChange={(value) =>
                      updateData((draft) => {
                        draft.projects[index].meta = value;
                        return draft;
                      })
                    }
                  />
                </>
              )}
              <div className="field">
                <label>Bullets</label>
                {item.bullets.map((bullet, bulletIndex) => (
                  <div
                    className={`bulletRow ${isExperience ? '' : 'bulletRowProject'}`.trim()}
                    key={`${item.id}-bullet-${bulletIndex}`}
                    draggable
                    onDragStart={() => setDraggedBullet({ listType: type, itemIndex: index, bulletIndex })}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      if (!draggedBullet) return;
                      if (draggedBullet.listType !== type || draggedBullet.itemIndex !== index) return;
                      moveBullet(type, index, draggedBullet.bulletIndex, bulletIndex);
                      setDraggedBullet(null);
                    }}
                    onDragEnd={() => setDraggedBullet(null)}
                  >
                    <button className="dragHandle bulletHandle" title="Drag to reorder">
                      ⠿
                    </button>
                    <textarea
                      className="textarea"
                      value={bullet}
                      rows={2}
                      onChange={(event) =>
                        updateData((draft) => {
                          draft[type][index].bullets[bulletIndex] = event.target.value;
                          return draft;
                        })
                      }
                    />
                    <button
                      className="iconBtn danger"
                      onClick={() =>
                        updateData((draft) => {
                          draft[type][index].bullets.splice(bulletIndex, 1);
                          return draft;
                        })
                      }
                      aria-label="Delete bullet"
                      title="Delete bullet"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  className="ghostBtn"
                  onClick={() =>
                    updateData((draft) => {
                      draft[type][index].bullets.push('');
                      return draft;
                    })
                  }
                >
                  + Add bullet
                </button>
              </div>
            </div>
          </div>
        ))}
        <button
          className="addBtn"
          onClick={() =>
            updateData((draft) => {
              draft[type].push(
                isExperience
                  ? { id: `exp_${Date.now()}`, enabled: true, company: 'New Company', role: 'Role', meta: '', bullets: [''] }
                  : { id: `proj_${Date.now()}`, enabled: true, name: 'New Project', meta: '', bullets: [''] }
              );
              return draft;
            })
          }
        >
          + Add {isExperience ? 'experience' : 'project'}
        </button>
      </div>
    );
  }

  async function generatePdf(mode = 'download') {
    const fileName = normalizeName(exportDialog.fileName) || normalizeName(outputName) || 'resume_export';
    setOutputName(fileName);
    setIsGenerating(true);
    setStatus({ message: 'Building PDF…', tone: '' });

    try {
      let blob;
      try {
        blob = await renderPdfInBrowser({
          data,
          sections,
          title: titleForPreset(currentPreset, customPresets),
          accentColor: settings.accentColor,
          pdfPreset: settings.pdfPreset,
        });
      } catch (browserError) {
        const response = await fetch('/api/generate-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data,
            sections,
            title: titleForPreset(currentPreset, customPresets),
            accentColor: settings.accentColor,
            pdfPreset: settings.pdfPreset,
          }),
        });
        if (!response.ok) throw browserError;
        blob = await response.blob();
      }

      if (mode === 'saveAs' && window.showSaveFilePicker) {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: `${fileName}.pdf`,
            types: [{ description: 'PDF Document', accept: { 'application/pdf': ['.pdf'] } }],
          });
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
        } catch (error) {
          if (error.name === 'AbortError') {
            setStatus({ message: 'Save cancelled', tone: '' });
            setIsGenerating(false);
            setExportDialog({ open: false, fileName: '' });
            return;
          }
          throw error;
        }
      } else {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `${fileName}.pdf`;
        anchor.click();
        URL.revokeObjectURL(url);
      }

      setStatus({
        message: mode === 'saveAs' ? `Saved as ${fileName}.pdf` : `Downloaded ${fileName}.pdf`,
        tone: 'ok',
      });
      setExportDialog({ open: false, fileName: '' });
    } catch (error) {
      setStatus({ message: `PDF generation failed: ${error.message}`, tone: 'err' });
    } finally {
      setIsGenerating(false);
    }
  }

  function renderContent() {
    const section = activeSection();
    switch (section?.key) {
      case 'profile':
        return (
          <div className="panel">
            <Field
              label="Profile Summary"
              value={data.profile}
              multiline
              rows={8}
              onChange={(value) => updateData((draft) => ({ ...draft, profile: value }))}
            />
          </div>
        );
      case 'experience':
        return renderList('experience');
      case 'projects':
        return renderList('projects');
      case 'skills':
        return (
          <div className="panel">
            <Field
              label="Key Skills"
              value={data.keySkills}
              multiline
              rows={3}
              onChange={(value) => updateData((draft) => ({ ...draft, keySkills: value }))}
            />
            {data.skills.map((skill, index) => (
              <div className="skillRow" key={skill.id || index}>
                <input
                  className="input"
                  value={skill.category}
                  onChange={(event) =>
                    updateData((draft) => {
                      draft.skills[index].category = event.target.value;
                      return draft;
                    })
                  }
                />
                <textarea
                  className="textarea"
                  rows={1}
                  value={skill.value}
                  onChange={(event) =>
                    updateData((draft) => {
                      draft.skills[index].value = event.target.value;
                      return draft;
                    })
                  }
                />
                <label className="toggleLabel">
                  <input
                    type="checkbox"
                    checked={skill.enabled}
                    onChange={(event) =>
                      updateData((draft) => {
                        draft.skills[index].enabled = event.target.checked;
                        return draft;
                      })
                    }
                  />
                  include
                </label>
                <button className="miniBtn" onClick={() => moveItem('skills', index, -1)}>↑</button>
                <button className="miniBtn" onClick={() => moveItem('skills', index, 1)}>↓</button>
                <button className="miniBtn danger" onClick={() =>
                  updateData((draft) => {
                    draft.skills.splice(index, 1);
                    return draft;
                  })
                }>Delete</button>
              </div>
            ))}
            <button className="addBtn" onClick={() =>
              updateData((draft) => {
                draft.skills.push({ id: `skill_${Date.now()}`, enabled: true, category: '', value: '' });
                return draft;
              })
            }>
              + Add skill
            </button>
          </div>
        );
      case 'ossBullets':
        return (
          <div className="panel">
            {data.ossBullets.map((bullet, index) => (
              <div
                className="bulletRow"
                key={`oss-${index}`}
                draggable
                onDragStart={() => setDraggedBullet({ listType: 'ossBullets', itemIndex: null, bulletIndex: index })}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  if (!draggedBullet || draggedBullet.listType !== 'ossBullets') return;
                  moveBullet('ossBullets', null, draggedBullet.bulletIndex, index);
                  setDraggedBullet(null);
                }}
                onDragEnd={() => setDraggedBullet(null)}
              >
                <button className="dragHandle bulletHandle" title="Drag to reorder">
                  ⠿
                </button>
                <textarea
                  className="textarea"
                  rows={2}
                  value={bullet}
                  onChange={(event) =>
                    updateData((draft) => {
                      draft.ossBullets[index] = event.target.value;
                      return draft;
                    })
                  }
                />
                <button className="iconBtn danger" onClick={() =>
                  updateData((draft) => {
                    draft.ossBullets.splice(index, 1);
                    return draft;
                  })
                } aria-label="Delete bullet" title="Delete bullet">
                  ×
                </button>
              </div>
            ))}
            <button className="addBtn" onClick={() =>
              updateData((draft) => {
                draft.ossBullets.push('');
                return draft;
              })
            }>
              + Add OSS bullet
            </button>
          </div>
        );
      case 'notes':
        return (
          <div className="panel">
            <Field
              label="Notes"
              value={data.notes}
              multiline
              rows={5}
              onChange={(value) => updateData((draft) => ({ ...draft, notes: value }))}
            />
          </div>
        );
      case 'education':
        return (
          <div className="panel">
            <Field
              label="Education"
              value={data.education}
              multiline
              rows={3}
              onChange={(value) => updateData((draft) => ({ ...draft, education: value }))}
            />
          </div>
        );
      case 'contact':
        return (
          <div className="panel">
            {Object.keys(data.contact).map((key) => (
              <Field
                key={key}
                label={key}
                value={data.contact[key]}
                onChange={(value) =>
                  updateData((draft) => {
                    draft.contact[key] = value;
                    return draft;
                  })
                }
              />
            ))}
          </div>
        );
      default:
        return (
          <div className="panel">
            <Field
              label={section?.label || 'Custom section'}
              value={data.customSections?.[section?.id]?.body || ''}
              multiline
              rows={10}
              onChange={(value) =>
                updateData((draft) => {
                  draft.customSections[section.id] = {
                    ...(draft.customSections[section.id] || {}),
                    body: value,
                  };
                  return draft;
                })
              }
            />
          </div>
        );
    }
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebarHeader">
          <div className="brandRow">
            <AppIcon />
            <div>
              <h1>Resume Variant Builder</h1>
              <p>Make new variants of your CV's as needed.</p>
            </div>
          </div>
        </div>
        <button className="addBtn sidebarAddBtn" onClick={addSection}>
          + Add section
        </button>
        <nav className="nav">
          {sections.map((section) => (
            <div
              key={section.id}
              className={`navRow ${currentSection === section.id ? 'active' : ''}`}
              draggable
              onDragStart={() => setDraggedSectionId(section.id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                moveSection(draggedSectionId, section.id);
                setDraggedSectionId(null);
              }}
              onDragEnd={() => setDraggedSectionId(null)}
            >
              <button className="dragHandle" onClick={() => setCurrentSection(section.id)} title="Drag to reorder">
                ⠿
              </button>
              <button className="navLabelBtn" onClick={() => setCurrentSection(section.id)}>
                {section.label}
              </button>
              <button className="iconBtn" onClick={() => renameSection(section.id)} title="Rename section" aria-label={`Rename ${section.label}`}>
                <EditIcon />
              </button>
              <button className="iconBtn danger" onClick={() => deleteSection(section.id)} aria-label={`Delete ${section.label}`}>
                <DeleteIcon />
              </button>
            </div>
          ))}
        </nav>
        <div className="sidebarFooter">
          <a
            className="footerBtn donateBtn footerLink"
            href="https://ko-fi.com/qmanas"
            target="_blank"
            rel="noreferrer"
          >
            Support on Ko-fi
          </a>
          <button
            className="footerBtn"
            onClick={() => {
              setSettingsPage('general');
              setSettingsDialogOpen(true);
            }}
          >
            Settings
          </button>
          <a
            className="footerLink"
            href="https://github.com/qmanas"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon />
            <span>qmanas</span>
          </a>
          <div className="versionText">v1.0.0</div>
        </div>
      </aside>

      <main className="main">
        <div className="toolbar">
          <div className="toolbarTitle">{activeSection()?.label || 'Section'}</div>
          <div className="variantGroup">
            <span className="variantLabel">Preset</span>
            <select className="input compact" value={presetSelection} onChange={(event) => setPresetSelection(event.target.value)}>
                  {presetOptions.map((key) => (
                <option key={key} value={key}>
                  {key}
                  {customPresets[key] ? ' (custom)' : ''}
                </option>
              ))}
            </select>
            <button className="button secondary" onClick={() => loadPreset(presetSelection)}>Load</button>
          </div>
          <div className="variantGroup">
            <span className="variantLabel">Output</span>
            <input className="input compact" value={outputName} onChange={(event) => setOutputName(event.target.value)} />
          </div>
          <div className={`status ${status.tone}`}>{status.message}</div>
          <button className="button secondary" onClick={savePreset}>
            Save
          </button>
          <button className="button secondary" onClick={savePresetAs}>
            Save As...
          </button>
          <button className="button" onClick={() => setExportDialog({ open: true, fileName: normalizeName(outputName) || 'resume_export' })}>
            Generate PDF
          </button>
        </div>

        <section className="content">{renderContent()}</section>
      </main>

      {exportDialog.open && (
        <div className="modalScrim">
          <div className="modal">
            <h2>Generate PDF</h2>
            <p>Choose the final filename. On supported browsers, the next save dialog can overwrite an existing PDF.</p>
            <Field
              label="Filename"
              value={exportDialog.fileName}
              onChange={(value) => setExportDialog((prev) => ({ ...prev, fileName: value }))}
            />
            <div className="modalActions">
              <button className="button secondary" onClick={() => setExportDialog({ open: false, fileName: '' })} disabled={isGenerating}>
                Cancel
              </button>
              <button className="button secondary" onClick={() => generatePdf('download')} disabled={isGenerating}>
                {isGenerating ? 'Generating…' : 'Download PDF'}
              </button>
              <button className="button" onClick={() => generatePdf('saveAs')} disabled={isGenerating}>
                {isGenerating ? 'Generating…' : 'Save As...'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showOnboarding && (
        <div className="modalScrim">
          <div className="modal onboardingModal">
            <div className="onboardingHeader">
              <div className="onboardingEyebrow">Getting Started</div>
              <h2>Import your resume with any chat-based LLM</h2>
              <p>
                This app works best when you turn your master resume into structured JSON once, then reuse it to make targeted variants.
              </p>
            </div>

            <div className="onboardingDeck">
              {[
                {
                  title: '1. Open Import / Export',
                  body: 'Go to Settings, then open the Import / Export page. You will find a single prompt block there.',
                },
                {
                  title: '2. Use ChatGPT, Claude, or Gemini',
                  body: 'Copy that prompt into any chat-based LLM, upload your resume, and ask it to fill the JSON exactly as requested.',
                },
                {
                  title: '3. Paste the result back here',
                  body: 'Paste the returned JSON into the import box. Once imported, you can save presets, tweak sections, and generate new PDF variants quickly.',
                },
              ].map((step, index) => (
                <div
                  key={step.title}
                  className={`onboardingCard ${index === onboardingStep ? 'active' : ''} ${index < onboardingStep ? 'done' : ''}`}
                >
                  <div className="onboardingCardTitle">{step.title}</div>
                  <div className="onboardingCardBody">{step.body}</div>
                </div>
              ))}
            </div>

            <div className="onboardingSteps">
              {[0, 1, 2].map((step) => (
                <button
                  key={step}
                  className={`stepDot ${step === onboardingStep ? 'active' : ''}`}
                  onClick={() => setOnboardingStep(step)}
                  aria-label={`Go to onboarding step ${step + 1}`}
                />
              ))}
            </div>

            <div className="modalActions">
              <button className="button secondary" onClick={() => finishOnboarding(false)}>
                Skip for now
              </button>
              {onboardingStep > 0 ? (
                <button className="button secondary" onClick={() => setOnboardingStep((prev) => Math.max(prev - 1, 0))}>
                  Back
                </button>
              ) : null}
              {onboardingStep < 2 ? (
                <button className="button" onClick={() => setOnboardingStep((prev) => Math.min(prev + 1, 2))}>
                  Next
                </button>
              ) : (
                <button className="button" onClick={() => finishOnboarding(true)}>
                  Open Import / Export
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {settingsDialogOpen && (
        <div className="modalScrim">
          <div className="modal settingsModal">
            <div className="settingsShell">
              <div className="settingsNav">
                <h2>Settings</h2>
                <button
                  className={`settingsNavBtn ${settingsPage === 'general' ? 'active' : ''}`}
                  onClick={() => setSettingsPage('general')}
                >
                  General
                </button>
                <button
                  className={`settingsNavBtn ${settingsPage === 'import' ? 'active' : ''}`}
                  onClick={() => setSettingsPage('import')}
                >
                  Import / Export
                </button>
              </div>
              <div className="settingsPanel">
                {settingsPage === 'general' ? (
                  <>
                    <p>Pick the PDF layout preset and accent color. New layout files added under `server/resume-presets` will automatically show up here.</p>
                    <div className="field">
                      <label>PDF Layout Preset</label>
                      <select
                        className="input"
                        value={settings.pdfPreset}
                        onChange={(event) =>
                          setSettings((prev) => ({
                            ...prev,
                            pdfPreset: event.target.value,
                          }))
                        }
                      >
                        {pdfPresets.map((preset) => (
                          <option key={preset.id} value={preset.id}>
                            {preset.name}
                          </option>
                        ))}
                      </select>
                      <div className="settingsHelp">
                        {pdfPresets.find((preset) => preset.id === settings.pdfPreset)?.description || 'PDF preset'}
                      </div>
                    </div>
                    <div className="field">
                      <label>Resume Accent Color</label>
                      <div className="colorField">
                        <input
                          className="colorInput"
                          type="color"
                          value={settings.accentColor}
                          onChange={(event) =>
                            setSettings((prev) => ({
                              ...prev,
                              accentColor: event.target.value,
                            }))
                          }
                        />
                        <input
                          className="input"
                          value={settings.accentColor}
                          onChange={(event) =>
                            setSettings((prev) => ({
                              ...prev,
                              accentColor: event.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label className="checkboxWrap">
                        <input
                          type="checkbox"
                          checked={!settings.personalized}
                          onChange={(event) =>
                            setSettings((prev) => ({ ...prev, personalized: !event.target.checked }))
                          }
                        />
                        Show Built-in Demo Variants (Alex Morgan)
                      </label>
                    </div>
                  </>
                ) : (
                  <>
                    <p>
                      Use the prompt for AI-assisted resume import, or export and re-import your full preset library as one JSON bundle.
                    </p>
                    <div className="field">
                      <label>Preset Bundle Export</label>
                      <button className="button secondary inlineAction" onClick={exportAllPresets}>
                        Export All Presets
                      </button>
                    </div>
                    <div className="field">
                      <label>LLM Prompt</label>
                      <textarea className="textarea mono" rows={12} value={importPrompt} readOnly />
                      <button className="button secondary inlineAction" onClick={() => copyText(importPrompt, 'Prompt')}>
                        Copy Prompt
                      </button>
                    </div>
                    <div className="field">
                      <label>Paste Import JSON</label>
                      <textarea
                        className="textarea mono"
                        rows={12}
                        value={importPayload}
                        onChange={(event) => setImportPayload(event.target.value)}
                        placeholder="Paste either the completed LLM JSON or a full exported preset bundle here."
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="modalActions">
              <button
                className="button secondary"
                onClick={() => {
                  setSettingsDialogOpen(false);
                  setSettingsPage('general');
                }}
              >
                Close
              </button>
              {settingsPage === 'import' ? (
                <button className="button" onClick={importFromJson} disabled={!importPayload.trim()}>
                  Import JSON
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, multiline = false, rows = 1 }) {
  return (
    <div className="field">
      <label>{label}</label>
      {multiline ? (
        <textarea className="textarea" rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className="input" value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </div>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="iconSvg">
      <path
        d="M4 20l3.5-.8L18 8.7 15.3 6 4.8 16.5 4 20Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.8 7.5 16.5 10.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="iconSvg">
      <path
        d="M5 7h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9 7V5.5h6V7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 7l.7 11h6.6L16 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 10.2v5.2M13.5 10.2v5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="iconSvg">
      <path
        d="M12 3.2a8.8 8.8 0 0 0-2.78 17.15c.44.08.6-.18.6-.42v-1.46c-2.45.53-2.97-1.04-2.97-1.04-.4-1.03-.98-1.3-.98-1.3-.8-.56.06-.55.06-.55.88.06 1.34.9 1.34.9.79 1.33 2.07.95 2.57.73.08-.56.3-.95.55-1.17-1.96-.22-4.03-.96-4.03-4.3 0-.95.34-1.72.9-2.32-.1-.22-.4-1.1.08-2.28 0 0 .73-.23 2.4.9a8.33 8.33 0 0 1 4.36 0c1.66-1.13 2.39-.9 2.39-.9.48 1.18.18 2.06.1 2.28.56.6.9 1.37.9 2.32 0 3.35-2.08 4.08-4.06 4.3.31.26.6.78.6 1.58v2.35c0 .24.16.5.6.42A8.8 8.8 0 0 0 12 3.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AppIcon() {
  return (
    <svg viewBox="0 0 128 128" aria-hidden="true" className="appIconSvg">
      <rect width="128" height="128" rx="28" fill="#F4F1E8" />
      <rect x="22" y="20" width="84" height="88" rx="16" fill="white" stroke="#D8D2C4" strokeWidth="4" />
      <path d="M40 42H88" stroke="#2E7D32" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 58H82" stroke="#B8B1A1" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 72H78" stroke="#B8B1A1" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 86H68" stroke="#B8B1A1" strokeWidth="5" strokeLinecap="round" />
      <path d="M82 78L90 86L104 70" stroke="#2E7D32" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default App;
