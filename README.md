# ResumeCraft — Best Resume Builder

**Tagline:** Build a resume that engineers respect. ⚙️

A small, privacy-first, client-side resume builder and previewer built with Tailwind CSS and vanilla JavaScript. The app provides real-time ATS (Applicant Tracking System) scoring, local autosave using LocalStorage, an interactive resume builder UI, and a print/export-friendly resume view.

**Live demo:** https://mohd-ahtasham-ansari.github.io/best-resume-builder/ ✅

---

## 🚀 Features

- Real-time ATS scoring and keyword hints
- Local autosave (no backend; uses `localStorage`)
- Responsive UI and print-optimized styles for A4/PDF
- Theme toggle (light/dark) persisted across sessions
- Add/edit experiences, projects, certifications, and skills

---

## 📁 Project Structure

- `index.html` — Marketing / landing page
- `app.html` — Main resume builder UI
- `features.html`, `how-it-works.html`, `developer.html` — Info pages
- `js/` — JavaScript logic
  - `builder.js` — Core builder, autosave, ATS scoring
  - `common.js` — Theme toggle and shared utilities
- `css/style.css` — Project styles (Tailwind + custom)
- `preview.png` — App preview image

---

## 📷 Preview

Paste or add a screenshot of the app here. Example markdown you can replace with your image:

```markdown
![ResumeCraft preview](preview.png)
```

(You can paste the image directly into this file on GitHub or add `preview.png` to the repo and keep the markdown above.)

---

## 💻 Getting Started

No build step required — this is a static site. You can open `index.html` or `app.html` directly in your browser. For a local web server (recommended), run in PowerShell:

```powershell
# Using Python 3
python -m http.server 8000; Start-Process 'http://localhost:8000'
```

Then open `http://localhost:8000` in your browser.

---

## ⚠️ Important Security Notes

- Current storage uses HTML strings for experience/project entries. Those HTML fragments are written back into the DOM when loading saved data, which poses an XSS risk.
  - Recommended fix: store structured objects (e.g., `{ company, role, start, end, description }`) and render DOM nodes with safe text insertion methods.
- Validate and sanitize any user-provided HTML before inserting it into the page.

---

## 🛠️ Dev & Contribution Suggestions

- Replace HTML-based persistence with structured JSON objects and a renderer that avoids innerHTML.
- Add import/export JSON UI for backups and transfers.
- Improve ATS heuristics: use word-boundary matching, stemming/plural normalization, and an external keyword list for tuning.
- Add unit tests for ATS scoring and parsing logic.
- DRY and centralize theme logic (`js/common.js`) across pages; avoid inline handlers and move to event delegation.

---

## ✅ Known Limitations

- No server-side storage or authentication (by design: privacy-first).
- No export/import UI for JSON backups yet.
- Event handling uses inline HTML for dynamic items — move to event delegation for maintainability.

---

## 📜 License

MIT — feel free to copy, modify, and contribute.

---

## ✉️ Contact

See `developer.html` for maintainer info and links.

---

Thanks for using ResumeCraft — want me to open a PR that replaces HTML persistence with structured JSON and adds an export/import UI? ✅
