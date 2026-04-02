export const DEFAULT_ACCENT = '#2E7D32';
export const DEFAULT_NAME = 'Alex Morgan';

function ensurePdfDocument() {
  if (!window.PDFDocument) {
    throw new Error('Browser PDF runtime is not loaded');
  }
  return window.PDFDocument;
}

export function pageLeft(doc) {
  return doc.page.margins.left;
}

export function pageRight(doc) {
  return doc.page.width - doc.page.margins.right;
}

export function contentWidth(doc) {
  return pageRight(doc) - pageLeft(doc);
}

export function pageBottom(doc) {
  return doc.page.height - doc.page.margins.bottom;
}

export function ensureSpace(doc, neededHeight) {
  if (doc.y + neededHeight <= pageBottom(doc)) return;
  doc.addPage();
}

export function drawBullets(doc, bullets, options = {}) {
  const bulletX = options.bulletX ?? pageLeft(doc) + 4;
  const textX = options.textX ?? pageLeft(doc) + 16;
  const width = options.width ?? pageRight(doc) - textX;
  const fontName = options.fontName ?? 'Helvetica';
  const fontSize = options.fontSize ?? 8.6;
  const lineGap = options.lineGap ?? 3;
  const color = options.color ?? '#444444';

  (bullets || []).forEach((bullet) => {
    doc.font(fontName).fontSize(fontSize).fillColor(color);
    const textHeight = doc.heightOfString(bullet, { width, lineGap });
    ensureSpace(doc, textHeight + 4);
    const y = doc.y;
    doc.text('•', bulletX, y, { lineBreak: false });
    doc.text(bullet, textX, y, {
      width,
      lineGap,
      align: 'left',
    });
    doc.y = y + textHeight + 2;
  });
}

export function defaultOrderedSections(sections = []) {
  return sections.length
    ? sections
    : [
        { id: 'profile', key: 'profile', label: 'Profile', type: 'builtin' },
        { id: 'experience', key: 'experience', label: 'Experience', type: 'builtin' },
        { id: 'projects', key: 'projects', label: 'Projects', type: 'builtin' },
        { id: 'skills', key: 'skills', label: 'Technical Skills', type: 'builtin' },
        { id: 'ossBullets', key: 'ossBullets', label: 'Notes Bullets', type: 'builtin' },
        { id: 'notes', key: 'notes', label: 'Notes', type: 'builtin' },
        { id: 'education', key: 'education', label: 'Education', type: 'builtin' },
        { id: 'contact', key: 'contact', label: 'Contact', type: 'builtin' },
      ];
}

export function startDocument(options = {}) {
  const PDFDocument = ensurePdfDocument();
  const doc = new PDFDocument({
    size: 'A4',
    margin: options.margin ?? 40,
  });
  const chunks = [];

  doc.on('data', (chunk) => {
    chunks.push(chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk));
  });

  return { doc, chunks };
}

export function finalizeDocument(doc, chunks) {
  return new Promise((resolve) => {
    doc.on('end', () => {
      resolve(new Blob(chunks, { type: 'application/pdf' }));
    });
    doc.end();
  });
}
