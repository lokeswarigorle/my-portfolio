# Lokeswari Gorle — Software Engineer Portfolio

A modern, responsive personal portfolio built with **React.js**, **Vite**, **JavaScript**, **HTML5**, and **CSS3**, designed for recruiters and technical interviewers.

## Features

- **Dark & Light Theme Toggle** (defaults to dark navy / obsidian with cyan, blue, and violet accents; persisted in `localStorage`).
- **Sticky Responsive Navbar** with active section highlighting, smooth scrolling, mobile drawer, and Download Resume button.
- **Complete Sections**: Hero (with portrait), About Me, Technical Skills (categorized with authentic technology icons, no fake percentages), Featured Projects (3 custom UI previews + accessible detail modals), Internship Experience (vertical timeline), Education, Certifications, Achievements, Contact Me, and Footer.
- **Honest Resume & Contact Handling**:
  - No fake resume PDF is bundled. Place your real PDF at `public/assets/resume/Lokeswari_Gorle_Resume.pdf` and the Download Resume buttons will immediately serve it.
  - Contact form validates inputs and opens a pre-filled `mailto:` draft when no backend/form service endpoint is configured (or submits directly via `POST` once you set `contactFormEndpoint`).
- **Accessibility & Performance**: Skip-to-content link, keyboard-accessible modals/menus, `prefers-reduced-motion` support, SEO metadata, custom `LG` SVG favicon, and fast Vite production build.

## Project Structure

```text
loki_portfolio/
├── public/
│   └── assets/
│       ├── favicon/favicon.svg
│       ├── images/profile.jpg
│       └── resume/                  # Add Lokeswari_Gorle_Resume.pdf here
├── src/
│   ├── components/
│   │   ├── BackToTop.jsx
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── ScrollReveal.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolioData.js         # Centralized editable content
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Quick Customization

All personal details live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Profile photo**: Replace `public/assets/images/profile.jpg`.
2. **Resume PDF**: Place your actual resume PDF at `public/assets/resume/Lokeswari_Gorle_Resume.pdf`.
3. **LinkedIn & LeetCode URLs**: Set `PERSONAL_INFO.social.linkedin` and `PERSONAL_INFO.social.leetcode`.
4. **Project links & screenshots**: Fill in `githubUrl`, `liveUrl`, or `screenshot` on each item in `PROJECTS`.
5. **Internship organization**: Update `organization` on Internship 3 if you want to display the organization name from your second resume.
6. **Certification verification links**: Fill in `certificateUrl` on items in `CERTIFICATIONS`.
7. **Direct contact form submission**: Set `PERSONAL_INFO.contactFormEndpoint` to a working Formspree / backend endpoint URL.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
