# 📄 Resume Variant Builder (FOSS)

**Build multiple variants of your resume from a single ground truth—locally and privately.**

Designed for the modern job hunt where one size doesn't fit all. Use this to quickly tailor specialized CVs (e.g., Flutter, Backend, AI/RAG) from your master resume without hitting LLM credit limits or losing layout control.

## ✨ Key Features

- 🔒 **Privacy-First**: Entirely local-first. No servers, no tracking, no analytics. Your data stays in your browser.
- 📱 **Local-First PWA**: Works offline and can be installed as a standalone app on your desktop or mobile.
- 🤖 **AI-Assisted Import**: Use any LLM (Claude, ChatGPT, Gemini) with our built-in prompt to instantly turn your existing PDF/Text resume into structured JSON.
- 📑 **Variant Management**: Distinct **Save** and **Save As...** workflow. Create a "Master" and branch off into as many role-specific variants as you need.
- 🎨 **Multi-Layout PDF**: Generate professional PDFs natively in the browser using PDFKit. No server-side rendering required.
- 🧹 **Personalized Mode**: One-click import clears out demo data and hides built-in examples, giving you a clean slate for your own career.

## 💪 Tech Stack

- **React** (Vite-powered)
- **PDFKit** (Natively bundled for browser rendering)
- **Vanilla CSS** (Premium, custom design system)
- **Service Workers** (For offline-first capabilities)

## 🚀 Getting Started

### 1. Run Locally

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` to start building.

### 2. The Workflow

1. **Import Ground Truth**: Go to **Settings > Import**, copy the AI prompt, and give it to your favorite LLM along with your current resume.
2. **Setup Master**: Paste the resulting JSON back into the app. This becomes your `Master` preset and hides the sample data.
3. **Branch Variants**:
   - Edit the content to target a specific role (e.g., "Senior Flutter Engineer").
   - Click **Save As...** and name it "Flutter".
   - Your `Master` stays untouched, and you now have a specialized "Flutter" variant ready for PDF export.
4. **Export**: Choose a layout preset (Classic, Stacked, etc.) and hit **Generate PDF**.

## 🛠 Contributing

This is a FOSS project! We welcome PRs for:
- 🖋 **New PDF Layouts**: Add templates in `src/pdf-presets/`.
- ✨ **UI/UX Polishing**: Enhancements to the React editor.
- 🧩 **Bug Fixes**: Help us keep the local storage and PWA logic robust.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built by [qmanas](https://github.com/qmanas) | [Support on Ko-fi](https://ko-fi.com/qmanas)

