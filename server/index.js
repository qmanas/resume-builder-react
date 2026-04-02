import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { listPdfPresets, renderResumePdf } from './resume-presets/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const app = express();
app.use(express.json({ limit: '5mb' }));

app.get('/api/pdf-presets', async (req, res) => {
  try {
    res.json(await listPdfPresets());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/generate-pdf', async (req, res) => {
  try {
    const pdf = await renderResumePdf(req.body);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Cache-Control', 'no-store');
    res.send(pdf);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.use(express.static(rootDir));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(rootDir, 'index.html'));
});

app.listen(3001, () => {
  console.log('Resume Variant Builder server listening on http://localhost:3001');
});
