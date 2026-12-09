# ResumeAI — Professional Resume Builder

A responsive resume builder built with React, TypeScript, Tailwind CSS and Lucide icons.

## Features

- Responsive top navigation and section navigation
- Personal details, professional summary, experience, education, skills, projects and certifications
- Live resume preview
- Eight selectable resume templates: Modern, Classic, Minimal, Executive, Creative, Tech, Elegant and Professional
- Profile photo upload with editor and live-preview display (optional; JPG, PNG or WebP up to 1.5 MB)
- Local browser autosave using LocalStorage
- Rule-based professional summary suggestion
- Interactive resume completeness checklist with completed/missing items and shortcuts to edit each section (not a real ATS score)
- Print / Save as PDF

## Requirements

- Node.js 22.12+ (recommended for the Vite version in this project)
- npm

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Notes

- Resume data, including an uploaded profile photo, is stored in the current browser using LocalStorage. It is not uploaded to a server. The profile photo is optional and limited to 1.5 MB.
- The summary suggestion is a local template-based helper. It does not call an AI API.
- The completeness indicator checks whether common resume sections contain information. It is not an ATS compatibility score.
- To export, click **Export PDF**, then choose **Save as PDF** in the browser print dialog.
"# ResumeBuilder" 
