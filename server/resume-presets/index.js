import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const presetDir = path.dirname(fileURLToPath(import.meta.url));

function presetFiles() {
  return fs
    .readdirSync(presetDir)
    .filter((file) => file.endsWith('.js') && !['index.js', 'shared.js'].includes(file));
}

async function importPresetModule(fileName) {
  const moduleUrl = pathToFileURL(path.join(presetDir, fileName)).href;
  return import(moduleUrl);
}

export async function listPdfPresets() {
  const modules = await Promise.all(presetFiles().map((fileName) => importPresetModule(fileName)));
  return modules
    .map((mod) => mod.preset)
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function renderResumePdf({ pdfPreset = 'classic', ...payload }) {
  const presets = await listPdfPresets();
  const selected = presets.find((item) => item.id === pdfPreset) || presets.find((item) => item.id === 'classic') || presets[0];
  if (!selected) {
    throw new Error('No PDF presets found');
  }
  const module = await importPresetModule(`${selected.id}.js`);
  return module.renderPdf(payload);
}
