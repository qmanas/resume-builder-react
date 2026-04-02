import { preset as classicPreset, renderPdf as renderClassicPdf } from './classic.js';
import { preset as stackedPreset, renderPdf as renderStackedPdf } from './stacked.js';

const presetRegistry = {
  [classicPreset.id]: renderClassicPdf,
  [stackedPreset.id]: renderStackedPdf,
};

export const browserPdfPresets = [classicPreset, stackedPreset];

export async function renderPdfInBrowser({ pdfPreset = 'classic', ...payload }) {
  const render = presetRegistry[pdfPreset] || presetRegistry.classic;
  if (!render) {
    throw new Error('No browser PDF preset found');
  }
  return render(payload);
}
