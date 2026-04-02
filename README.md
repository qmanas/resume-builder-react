# Resume Variant Builder

Make new variants of your CV's as needed.

This is a basic resume-variant editor built with React on the frontend and a small Node/Express PDF server. It is meant to stay simple: edit structured resume content, save variants, and export PDFs with a small set of layout presets.

## What It Does

- Lets you edit a resume as structured sections instead of rewriting a full document every time.
- Supports multiple saved presets/variants, including a `master` preset.
- Exports PDF resumes from server-side layout presets.
- Includes a prompt-based import flow for turning a master resume into structured JSON using any LLM.
- Includes a JSON export/import flow for backing up and restoring your app state and presets.
- Supports section ordering, section deletion, custom sections, and basic notes sections.
- Allows switching between PDF layout presets from settings.

## What It Does Not Try To Be

- Not a full hosted SaaS.
- Not a collaborative multi-user app.
- Not a polished design system.
- Not an AI service by itself.

The goal is a practical local-first tool that is easy to tweak and contribute to.

## Tech Stack

- React
- Vite
- Express
- PDFKit

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open the client URL shown by Vite, usually:

```text
http://localhost:5173
```

The PDF server runs alongside the frontend during development.

## Build

```bash
npm run build
```

## How To Use

1. Open the app.
2. Edit the `master` preset or load one of the sample variants.
3. Add, rename, reorder, or delete sections as needed.
4. Save your current state as a preset with `Save Preset`.
5. Generate a PDF using the current content and selected PDF layout preset.

## Import Options

There are two import paths inside Settings:

- LLM-assisted import:
  Copy the provided prompt, paste it into ChatGPT/Claude/Gemini along with your resume, then paste the returned JSON back into the app.
- Full bundle import:
  Paste a previously exported app JSON bundle to restore presets, settings, layout, and current content.

## Export Options

- `Export All Presets` downloads one JSON bundle containing presets, current data, section layout, output name, and settings.
- That same exported JSON can be pasted back into the import box later.

## PDF Layout Presets

PDF layouts live in:

```text
server/resume-presets
```

Each preset is just a server-side renderer module. New layout pull requests can be added by creating a new file in that folder and exporting:

- a `preset` object
- a `renderPdf()` function

Current examples:

- `classic`
- `stacked`

## Notes

- Browser storage is used for local persistence.
- The app ships with demo data by default.
- The included sample presets are placeholders meant to show structure, not real resumes.
