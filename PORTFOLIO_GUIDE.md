# Portfolio Maintenance & Deployment Guide — Bhavesh Ravindra Raut

All portfolio content is centralized in `src/data/portfolioData.ts`. You can also test edits live in the browser via **Edit Portfolio** and **Customize Profile** (stored in `localStorage`).

## 1. Replace Your Profile Photo
- **In code**: Place your photo inside `public/assets/` (for example `public/assets/bhavesh-portrait.jpg`) and update `profile.profileImageUrl` in `src/data/portfolioData.ts` to `"/assets/bhavesh-portrait.jpg"`.
- **In the browser**: Click **Customize Profile → Profile & Stats → Upload Photo** to preview a replacement immediately.

## 2. Add Certificates & Resume PDF
- **Resume PDF**:
  1. Place your PDF inside `public/assets/Bhavesh_Ravindra_Raut_Resume.pdf`.
  2. Set `resume.pdfUrl` to `"/assets/Bhavesh_Ravindra_Raut_Resume.pdf"` and `resume.lastUpdated` in `src/data/portfolioData.ts`.
  3. Or upload the PDF directly in the **Resume** section / **Customize Profile → Resume**.
- **Certificates**:
  1. Put certificate images or PDFs in `public/assets/certificates/`.
  2. Add an entry to `certifications` in `src/data/portfolioData.ts` with `verified: true`, or click **Add Certificate** in the **Certifications** section.

## 3. Add New Projects
- Open `src/data/portfolioData.ts` and add a new `ProjectEntry` object to the `projects` array (`status: 'Completed'` once verified, with real `githubUrl` / `liveDemoUrl`).
- Or click **Add Project** in the **Projects** section to create, edit, or delete entries interactively.

## 4. Connect a Contact Form Backend
- **Formspree (Fastest no-backend setup)**:
  1. Create a free form at https://formspree.io and copy your endpoint (`https://formspree.io/f/xxxxxxxx`).
  2. Set `profile.contactFormEndpoint` in `src/data/portfolioData.ts` (or in **Customize Profile**) to that URL.
- **Custom Backend**: Point `profile.contactFormEndpoint` to any POST endpoint accepting JSON `{ name, email, subject, message }`.
- When `contactFormEndpoint` is empty, the form transparently falls back to `mailto:` using `profile.email`.

## 5. Deploy to Vercel
1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import your GitHub repository.
3. Keep the detected **Vite** preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
