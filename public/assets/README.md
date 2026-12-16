# Assets Folder

This folder contains:

- `E_Haripriya_Resume.pdf` — generated one-page ATS-friendly PDF resume served at `/assets/E_Haripriya_Resume.pdf` (and copied to `dist/assets/E_Haripriya_Resume.pdf` on production build).
- `portfolio-preview.svg` — project card preview graphic for the Personal Portfolio Website.

## Updating Your Resume PDF

You can update the placeholders inside `scripts/generate-resume.mjs` (such as your email, phone number, city/state, study duration, CGPA, internship company/duration/tasks/certificate, and project links) and regenerate the PDF by running:

```powershell
npm run generate:resume
```

Alternatively, replace `public/assets/E_Haripriya_Resume.pdf` directly with any exported PDF using the same filename.
