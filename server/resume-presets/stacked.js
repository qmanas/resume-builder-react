import {
  DEFAULT_ACCENT,
  contentWidth,
  defaultOrderedSections,
  drawBullets,
  ensureSpace,
  finalizeDocument,
  pageLeft,
  pageRight,
  startDocument,
} from './shared.js';

const DEFAULT_NAME = 'Alex Morgan';

export const preset = {
  id: 'stacked',
  name: 'Stacked Slate',
  description: 'A denser alternative with stacked header details and darker section framing.',
};

function section(doc, title, accentColor) {
  doc.moveDown(0.9);
  const y = doc.y;
  doc.rect(pageLeft(doc), y, contentWidth(doc), 18).fillAndStroke('#F3F4F6', accentColor);
  doc.fillColor('#111827').font('Helvetica-Bold').fontSize(9.2).text(title.toUpperCase(), pageLeft(doc) + 8, y + 5, {
    width: contentWidth(doc) - 16,
    characterSpacing: 1,
  });
  doc.y = y + 24;
}

function renderBuiltinSection(doc, key, label, data, accentColor) {
  switch (key) {
    case 'profile':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(9.1).fillColor('#374151').text(data.profile, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 4,
      });
      return;
    case 'experience':
      section(doc, label, accentColor);
      data.experience.filter((item) => item.enabled).forEach((item) => {
        ensureSpace(doc, 58);
        doc.font('Helvetica-Bold').fontSize(10.4).fillColor('#0F172A').text(item.company, pageLeft(doc), doc.y, {
          width: contentWidth(doc) * 0.62,
        });
        doc.font('Helvetica').fontSize(8.4).fillColor(accentColor).text(item.role, pageLeft(doc), doc.y + 1, {
          width: contentWidth(doc),
          align: 'right',
        });
        doc.font('Helvetica-Oblique').fontSize(7.8).fillColor('#6B7280').text(item.meta, pageLeft(doc), doc.y + 2, {
          width: contentWidth(doc),
        });
        doc.moveDown(0.3);
        drawBullets(doc, item.bullets, { fontSize: 8.4, lineGap: 2.5, color: '#374151' });
        doc.moveDown(0.3);
      });
      return;
    case 'projects':
      section(doc, label, accentColor);
      data.projects.filter((item) => item.enabled).forEach((item) => {
        ensureSpace(doc, 48);
        doc.font('Helvetica-Bold').fontSize(9.8).fillColor('#111827').text(item.name, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        doc.font('Helvetica').fontSize(7.9).fillColor('#6B7280').text(item.meta, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        doc.moveDown(0.25);
        drawBullets(doc, item.bullets, { fontSize: 8.3, lineGap: 2.5, color: '#374151' });
        doc.moveDown(0.2);
      });
      return;
    case 'skills':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.8).fillColor('#374151').text(data.keySkills, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 3,
      });
      doc.moveDown(0.45);
      data.skills.filter((item) => item.enabled).forEach((item) => {
        doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#111827').text(`${item.category}`, pageLeft(doc), doc.y, {
          width: 130,
          continued: false,
        });
        doc.font('Helvetica').fontSize(8.5).fillColor('#374151').text(item.value, pageLeft(doc) + 132, doc.y - 10, {
          width: contentWidth(doc) - 132,
          lineGap: 2,
        });
        doc.moveDown(0.1);
      });
      return;
    case 'ossBullets':
      section(doc, label, accentColor);
      drawBullets(doc, data.ossBullets, { fontSize: 8.4, lineGap: 2.5, color: '#374151' });
      return;
    case 'notes':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.9).fillColor('#374151').text(data.notes, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 3,
      });
      return;
    case 'education':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.4).fillColor('#374151').text(data.education, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
      });
      return;
    case 'contact':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.1).fillColor('#374151').text(
        [
          data.contact.email,
          data.contact.phone,
          data.contact.location,
          data.contact.github,
          data.contact.linkedin,
        ].join('  |  '),
        pageLeft(doc),
        doc.y,
        { width: contentWidth(doc) }
      );
      return;
    default:
      return;
  }
}

function renderCustomSection(doc, sectionConfig, data, accentColor) {
  const body = data.customSections?.[sectionConfig.id]?.body || '';
  section(doc, sectionConfig.label, accentColor);
  doc.font('Helvetica').fontSize(8.9).fillColor('#374151').text(body, pageLeft(doc), doc.y, {
    width: contentWidth(doc),
    lineGap: 3,
  });
}

export async function renderPdf({ data, title, sections = [], accentColor = DEFAULT_ACCENT }) {
  const { doc, buffers } = startDocument({ margin: 36 });

  doc.font('Helvetica-Bold').fontSize(26).fillColor('#0F172A').text(DEFAULT_NAME);
  doc.font('Helvetica').fontSize(11.5).fillColor(accentColor).text(title);
  doc.moveDown(0.2);
  doc.font('Helvetica').fontSize(8.5).fillColor('#4B5563').text(data.contact.location);
  doc.font('Helvetica').fontSize(8.1).fillColor('#4B5563').text(
    [data.contact.email, data.contact.phone, data.contact.github, data.contact.linkedin].join('   |   '),
    pageLeft(doc),
    doc.y,
    { width: contentWidth(doc) }
  );
  doc.moveDown(0.45);
  const y = doc.y;
  doc.moveTo(pageLeft(doc), y).lineTo(pageRight(doc), y).strokeColor(accentColor).lineWidth(2).stroke();
  doc.moveDown(0.55);

  defaultOrderedSections(sections).forEach((sectionConfig) => {
    if (sectionConfig.type === 'custom') {
      renderCustomSection(doc, sectionConfig, data, accentColor);
    } else {
      renderBuiltinSection(doc, sectionConfig.key, sectionConfig.label, data, accentColor);
    }
  });

  return finalizeDocument(doc, buffers);
}
