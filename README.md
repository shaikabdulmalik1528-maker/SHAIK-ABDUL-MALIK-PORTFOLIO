# SHAIK ABDUL MALIK — PERSONAL PORTFOLIO

Ultra-dark cinematic personal developer portfolio for **Shaik Abdul Malik** — **AI/ML Engineer**, **Machine Learning Researcher**, and **Python Developer** (B.Tech CSE — AI & ML, Class of 2027, CGPA 8.3).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and an HTML5 Canvas **197-frame scroll-driven 2.5D character sequence**.

---

## Professional Positioning

Final-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with research and internship experience across:

- **National Remote Sensing Centre (NRSC), ISRO** — Machine Learning Research Intern (SMAP Vegetation Optical Depth downscaling ~9 km to 1 km using NISAR SAR and MODIS vegetation parameters)
- **BSERC Def-Space Summer Internship Programme 2026** — AI/ML Research Intern
- **Infosys Springboard** — AI/ML Track Virtual Internship
- **Harvinn Technologies** — Campus Ambassador

Core engineering focus areas: **AI Engineering**, **Machine Learning**, **Applied AI Research**, **Computer Vision**, **Explainable AI**, **Geospatial Machine Learning**, and **Python Backend Development**.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router, Server Components) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (`Outfit`, `Bebas Neue`, `Fira Code`, and `Caveat` via `next/font/google`)
- **Animation & Physics:** Framer Motion (`useScroll`, `useSpring`, `useTransform`, `useMotionValue`, `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Canvas Visuals:** HTML5 `<canvas>` 197-frame character sequence + ambient neural particle field

---

## Portfolio Features

- **Cinematic Hero & Interactive Lanyard ID Card:** Split editorial introduction with availability indicator, magnetic CTAs, and spring-physics Hero ID badge (`MALIK — AI/ML ENGINEER`).
- **About & Full-Body Dossier:** Engineering story (`Building Intelligence. Engineering Impact.`) paired with a 3D-tilting AI Engineer Dossier card displaying the full portrait.
- **Capabilities ("What I Build"):** Six capability domains covering AI & ML, Computer Vision, Python Engineering, Applied AI Research, Geospatial ML, and Explainable AI.
- **Research & Internship Timeline:** Verified chronology across NRSC / ISRO, BSERC Def-Space, Infosys Springboard, and Harvinn Technologies.
- **3D Case-Study Project Cards & Dedicated Routes:** Cursor-tilting spotlight cards, quick-preview modal, and dedicated project pages (`/projects/*`).
- **NRSC / ISRO Scientific ML Showcase:** Multi-sensor downscaling workflow and interactive `~9 km` vs `1 km` spatial resolution explorer.
- **The Intelligence Stack:** Interactive category explorer across AI/ML, Programming, ML Frameworks, Backend, Frontend, Data Science, and Tools.
- **Live GitHub Showcase:** Server-fetched GitHub profile and repositories via `/api/github` with curated fallback.
- **Ask Malik AI Assistant:** Floating glassmorphic Q&A assistant (`/api/chat`) strictly grounded in verified portfolio data, supporting optional live Gemini synthesis with automatic local fallback.
- **Responsive Navigation & Floating Glass Dock:** Top scroll-progress navbar with active section underline and bottom floating dock (cleanly adapted for desktop and mobile).

---

## Cinematic 197-Frame Character Animation

The portfolio uses **197 sequential PNG character frames** (`public/animations/malik/frame_0001.png` through `frame_0197.png`, `864×1152`) rendered via `MalikCharacterSequence`:

- Scroll progress (`0 → 1`) maps smoothly and reversibly across frames `1 → 197` using `useScroll`, `useSpring`, and `requestAnimationFrame`.
- Combines frame progression with section-aware camera `scale`, `x`/`y` framing, crimson rim-light counter-parallax, desktop pointer tilt, progressive milestone + nearby-window preloading, and `prefers-reduced-motion` support.

---

## Featured AI/ML Projects

1. **FraudShield AI** (`/projects/fraudshield-ai`) — AI-powered fraud detection platform combining Python, FastAPI, XGBoost, LightGBM, Isolation Forest, SHAP, Redis, React, and Docker.
   - [Live Demo](https://lush-fraud-shield-pulse.base44.app) · [GitHub](https://github.com/shaikabdulmalik1528-maker/FraudShield-AI)
2. **SignEase AI** (`/projects/signease-ai`) — Computer vision sign language learning and assessment platform using Python, OpenCV, MediaPipe, Scikit-learn, FastAPI, and SQLite.
   - [Live Demo](https://sign-ease-attractive-flow.base44.app/login)
3. **HalluciGuard AI** (`/projects/halluciguard-ai`) — Generative AI factual verification and prompting strategy research lab built with Python, Django, Gemini API, Pandas, OpenPyXL, and SQLite.
   - [Live Demo](https://fact-guard-lab.base44.app)
4. **SMAP VOD Downscaling Research (NRSC / ISRO)** (`/projects/nrsc-research`) — Machine Learning-Based Downscaling of SMAP VOD ~9 km to 1 km Using NISAR SAR and MODIS Vegetation Parameters across the Indo-Gangetic Plains.

---

## Resume Access

Visitors can immediately access Malik's latest resume PDF from both the Hero and Contact sections:

- **Download Resume:** Triggers an instant PDF download (`Shaik_Abdul_Malik_Resume.pdf`) via `/api/resume`.
- **View Resume:** Opens `public/resume.pdf` directly in a new browser tab (`/resume.pdf`).

---

## Installation & Local Development

```bash
git clone https://github.com/shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO.git
cd SHAIK-ABDUL-MALIK-PORTFOLIO
npm install
npm run dev
```

Open `http://localhost:3000`.

### Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Environment Variable Setup

Create `.env.local` from `.env.example` (never commit `.env.local` or secret keys):

```bash
cp .env.example .env.local
```

- `GEMINI_API_KEY` *(optional)*: Enables live Gemini responses inside **Ask Malik AI** (`/api/chat`) grounded in portfolio data. When omitted, the assistant automatically operates in local verified Q&A mode.
- `GITHUB_TOKEN` *(optional)*: Public read-only token to raise GitHub REST API rate limits for `/api/github`.
- `NEXT_PUBLIC_SITE_URL` *(optional)*: Canonical deployment URL used by `app/sitemap.ts` and `app/robots.ts`.

---

## Deployment (Vercel)

1. Push the repository to GitHub (`main` branch).
2. Import `shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO` in **Vercel**.
3. Leave Framework Preset as **Next.js** (`npm run build`).
4. Optionally add `GEMINI_API_KEY`, `GITHUB_TOKEN`, and `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables**.
5. Click **Deploy**.

---

## Connect

- **GitHub:** [https://github.com/shaikabdulmalik1528-maker](https://github.com/shaikabdulmalik1528-maker)
- **LinkedIn:** [https://www.linkedin.com/in/abdul-malik-shaik-b66b45375/](https://www.linkedin.com/in/abdul-malik-shaik-b66b45375/)
- **Email:** [shaikabdulmalik1528@gmail.com](mailto:shaikabdulmalik1528@gmail.com)
