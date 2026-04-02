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
  id: 'classic',
  name: 'Classic Green',
  description: 'The current clean single-column layout.',
};

function section(doc, title, accentColor) {
  doc.moveDown(0.8);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(accentColor).text(title.toUpperCase(), { characterSpacing: 1.2 });
  doc.moveDown(0.2);
  const y = doc.y;
  doc.moveTo(pageLeft(doc), y).lineTo(pageRight(doc), y).strokeColor('#DDDDDD').lineWidth(0.8).stroke();
  doc.moveDown(0.5);
}

function renderBuiltinSection(doc, key, label, data, accentColor) {
  switch (key) {
    case 'profile':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(9).fillColor('#444444').text(data.profile, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 3,
      });
      return;
    case 'experience':
      section(doc, label, accentColor);
      data.experience.filter((item) => item.enabled).forEach((item) => {
        ensureSpace(doc, 48);
        doc.font('Helvetica-Bold').fontSize(10).fillColor('#0F0F0F').text(item.company, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        const metaLine = item.role ? `${item.role}  |  ${item.meta}` : item.meta;
        doc.font('Helvetica-Oblique').fontSize(7.8).fillColor('#777777').text(metaLine, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        doc.moveDown(0.2);
        drawBullets(doc, item.bullets);
        doc.moveDown(0.25);
      });
      return;
    case 'projects':
      section(doc, label, accentColor);
      data.projects.filter((item) => item.enabled).forEach((item) => {
        ensureSpace(doc, 40);
        doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#0F0F0F').text(item.name, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        doc.font('Helvetica-Oblique').fontSize(7.5).fillColor('#777777').text(item.meta, pageLeft(doc), doc.y, {
          width: contentWidth(doc),
        });
        doc.moveDown(0.2);
        drawBullets(doc, item.bullets);
        doc.moveDown(0.15);
      });
      return;
    case 'skills':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(9).fillColor('#444444').text(data.keySkills, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 3,
      });
      doc.moveDown(0.4);
      data.skills.filter((item) => item.enabled).forEach((item) => {
        doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#0F0F0F').text(`${item.category}: `, pageLeft(doc), doc.y, {
          continued: true,
        });
        doc.font('Helvetica').fontSize(8.5).fillColor('#444444').text(item.value, {
          width: contentWidth(doc),
          lineGap: 2,
        });
        doc.moveDown(0.2);
      });
      return;
    case 'ossBullets':
      section(doc, label, accentColor);
      drawBullets(doc, data.ossBullets);
      return;
    case 'notes':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(9).fillColor('#444444').text(data.notes, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
        lineGap: 3,
      });
      return;
    case 'education':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.5).fillColor('#444444').text(data.education, pageLeft(doc), doc.y, {
        width: contentWidth(doc),
      });
      return;
    case 'contact':
      section(doc, label, accentColor);
      doc.font('Helvetica').fontSize(8.5).fillColor('#444444').text(
        [
          data.contact.email,
          data.contact.phone,
          data.contact.location,
          data.contact.github,
          data.contact.linkedin,
        ].join('   |   '),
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
  doc.font('Helvetica').fontSize(9).fillColor('#444444').text(body, pageLeft(doc), doc.y, {
    width: contentWidth(doc),
    lineGap: 3,
  });
}

export async function renderPdf({ data, title, sections = [], accentColor = DEFAULT_ACCENT }) {
  const { doc, buffers } = startDocument({ margin: 40 });

  doc.font('Helvetica-Bold').fontSize(24).fillColor('#0F0F0F').text(DEFAULT_NAME);
  doc.font('Helvetica').fontSize(11).fillColor(accentColor).text(title);
  doc.moveDown(0.4);

  const contactLine = [
    data.contact.email,
    data.contact.phone,
    data.contact.location,
    data.contact.github,
    data.contact.linkedin,
  ].join('   |   ');
  doc.font('Helvetica').fontSize(8.3).fillColor('#444444').text(contactLine, pageLeft(doc), doc.y, {
    width: contentWidth(doc),
  });
  doc.moveDown(0.5);
  const topRuleY = doc.y;
  doc.moveTo(pageLeft(doc), topRuleY).lineTo(pageRight(doc), topRuleY).strokeColor(accentColor).lineWidth(1.5).stroke();
  doc.moveDown(0.8);

  defaultOrderedSections(sections).forEach((sectionConfig) => {
    if (sectionConfig.type === 'custom') {
      renderCustomSection(doc, sectionConfig, data, accentColor);
    } else {
      renderBuiltinSection(doc, sectionConfig.key, sectionConfig.label, data, accentColor);
    }
  });

  return finalizeDocument(doc, buffers);
}
