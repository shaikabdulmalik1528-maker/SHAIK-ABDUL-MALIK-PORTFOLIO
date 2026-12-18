<div align="center">

<img src="./public/images/malik-character-main.jpg" alt="Shaik Abdul Malik — AI/ML Engineer" width="220" />

# SHAIK ABDUL MALIK — PERSONAL PORTFOLIO

### `AI/ML ENGINEER` · `MACHINE LEARNING RESEARCHER` · `PYTHON DEVELOPER`

*Engineering Intelligence. From Machine Learning Research to Intelligent Real-World Applications.*

[![Next.js](https://img.shields.io/badge/Next.js-15-0a0404?style=for-the-badge&logo=nextdotjs&logoColor=ff1e2d)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-0a0404?style=for-the-badge&logo=react&logoColor=ff1e2d)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-0a0404?style=for-the-badge&logo=typescript&logoColor=ff1e2d)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0a0404?style=for-the-badge&logo=tailwindcss&logoColor=ff1e2d)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0a0404?style=for-the-badge&logo=framer&logoColor=ff1e2d)](https://www.framer.com/motion/)
[![Python](https://img.shields.io/badge/Python-AI_%2F_ML-0a0404?style=for-the-badge&logo=python&logoColor=ff1e2d)](https://www.python.org/)

[![GitHub](https://img.shields.io/badge/GitHub-shaikabdulmalik1528--maker-ff1e2d?style=for-the-badge&logo=github&logoColor=white)](https://github.com/shaikabdulmalik1528-maker)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Abdul_Malik_Shaik-110707?style=for-the-badge&logo=linkedin&logoColor=ff4d61)](https://www.linkedin.com/in/abdul-malik-shaik-b66b45375/)
[![Email](https://img.shields.io/badge/Email-shaikabdulmalik1528%40gmail.com-110707?style=for-the-badge&logo=gmail&logoColor=ff4d61)](mailto:shaikabdulmalik1528@gmail.com)

</div>

---

## Overview

An ultra-dark obsidian (`#0a0404`) and crimson (`#ff1e2d`) personal developer portfolio built for **Shaik Abdul Malik**, a final-year **B.Tech Computer Science Engineering (Artificial Intelligence & Machine Learning)** student graduating in **2027** (**CGPA: 8.3**, Andhra Pradesh, India).

Designed as a fusion of an AI research laboratory and an interactive engineering showcase, the application combines **Server Components**, **HTML5 Canvas animation**, **Framer Motion scroll choreography**, **3D spotlight project cards**, **live GitHub API integration**, **direct resume PDF access**, and a grounded **Ask Malik AI** portfolio assistant.

| Profile Field | Details |
| :--- | :--- |
| **Full Name** | Shaik Abdul Malik |
| **Primary Roles** | AI/ML Engineer · Machine Learning Researcher · Python Developer |
| **Degree** | B.Tech Computer Science Engineering — Artificial Intelligence & Machine Learning |
| **Graduation & CGPA** | Class of 2027 · CGPA `8.3` |
| **Location** | Andhra Pradesh, India |
| **Core Focus** | AI Engineering, Machine Learning, Computer Vision, Explainable AI, Geospatial ML |
| **Repository** | [`shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO`](https://github.com/shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO) |

---

## Cinematic 197-Frame Character Animation

The homepage integrates a persistent **scroll-driven 2.5D character sequence** powered by **197 sequential PNG frames** (`public/animations/malik/frame_0001.png` through `frame_0197.png`, `864×1152`) rendered inside [`MalikCharacterSequence`](./components/character/MalikCharacterSequence.tsx).

- **True Scroll Synchronization:** Maps smoothed document scroll progress (`useScroll` + `useSpring`) directly across frames `0 → 196` via `requestAnimationFrame` (`Math.floor(scrollProgress * 196)`), supporting smooth forward and reverse scrubbing.
- **Section-Aware Camera Choreography:** Dynamically measures live DOM offsets for `#home`, `#about`, `#capabilities`, `#experience`, `#projects`, `#research`, and `#contact` to interpolate viewport `scale`, `x`/`y` framing, opacity, crimson rim-light counter-parallax, and dark readability scrims.
- **2.5D Pointer Depth:** Applies subtle perspective tilt (`rotateX`, `rotateY`) and parallax shifts on desktop pointers without triggering React re-renders.
- **Performance & Accessibility:** Prioritizes `frame_0001.png`, milestone keyframes, and a nearby sliding window (`±12` desktop / `±6` mobile) before streaming remaining batches; falls back to the nearest loaded frame or static portrait, disables pointer tilt on touch devices, and respects `prefers-reduced-motion`.

---

## Research & Internship Experience

| Organization | Role | Period | Verified Focus |
| :--- | :--- | :--- | :--- |
| **National Remote Sensing Centre (NRSC), ISRO** | Machine Learning Research Intern | `15 Sep 2026 – 15 Dec 2026` | Machine learning-based downscaling of SMAP Vegetation Optical Depth (`~9 km` to `1 km`) using NISAR SAR and MODIS vegetation parameters across the Indo-Gangetic Plains; Python geospatial preprocessing, data alignment, and spatial validation. |
| **BSERC Def-Space Summer Internship Programme 2026** | AI/ML Research Intern | `Jun 2026 – Aug 2026` | AI/ML and deep learning classification workflows, precision/recall/F1-score evaluation, and Python processing with NumPy, Pandas, and OpenCV. |
| **Infosys Springboard** | AI/ML Track Virtual Internship | `Jun 2026 – Aug 2026` | Supervised ML and computer vision workflows with Scikit-learn and PyTorch, exploratory data analysis, and FastAPI + SQLite application workflows. |
| **Harvinn Technologies** | Campus Ambassador | `Verified Role` | Selected Campus Ambassador representing Harvinn Technologies. |

---

## Featured AI/ML Projects

| # | Project | Category | Core Stack | Links |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **FraudShield AI** | AI-Powered Fraud Detection System | Python, FastAPI, XGBoost, LightGBM, Isolation Forest, SHAP, Redis, React, Docker | [Case Study](./app/projects/fraudshield-ai/page.tsx) · [GitHub](https://github.com/shaikabdulmalik1528-maker/FraudShield-AI) · [Live Demo](https://lush-fraud-shield-pulse.base44.app) |
| **02** | **SignEase AI** | Computer Vision & Sign Language Learning | Python, OpenCV, MediaPipe, Scikit-learn, FastAPI, SQLite | [Case Study](./app/projects/signease-ai/page.tsx) · [Live Demo](https://sign-ease-attractive-flow.base44.app/login) |
| **03** | **HalluciGuard AI** | Generative AI & Factual Verification Lab | Python, Django, Gemini API, Pandas, OpenPyXL, SQLite | [Case Study](./app/projects/halluciguard-ai/page.tsx) · [Live Demo](https://fact-guard-lab.base44.app) |
| **04** | **SMAP VOD Downscaling Research** | Satellite Remote Sensing & Scientific ML (NRSC / ISRO) | Python, SMAP VOD, NISAR SAR, MODIS, Geospatial Alignment, ML | [Research Route](./app/projects/nrsc-research/page.tsx) |

### Project Highlights

- **FraudShield AI (`/projects/fraudshield-ai`):** Combines gradient-boosted models (`XGBoost`, `LightGBM`) with `Isolation Forest` anomaly scoring, `SHAP` explainability, `Redis` transaction velocity monitoring, multi-tier risk routing, and a `FastAPI` + `React` dashboard.
- **SignEase AI (`/projects/signease-ai`):** Extracts 21-point `MediaPipe` hand landmarks via `OpenCV`, classifies gestures with `Scikit-learn`, and tracks learner practice sessions and recommendations through `FastAPI` and `SQLite`.
- **HalluciGuard AI (`/projects/halluciguard-ai`):** Compares Zero-Shot, Few-Shot, Chain-of-Thought, and Role-Based prompting via the `Gemini API` inside a `Django` + `SQLite` lab with `Pandas` and `OpenPyXL` Excel exports.
- **SMAP VOD Downscaling Research (`/projects/nrsc-research`):** Documents the multi-sensor workflow from `~9 km` SMAP VOD reference data + NISAR SAR and MODIS predictors to `1 km` VOD estimation and spatial validation, complete with an interactive spatial resolution explorer.

---

## Technology Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Frontend & UI** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React |
| **Typography** | `Outfit` (UI/body), `Bebas Neue` (cinematic display), `Fira Code` (technical labels), `Caveat` (accents) |
| **Motion & Visuals** | Framer Motion, HTML5 Canvas (`MalikCharacterSequence` & ambient neural field), CSS radial spotlights |
| **AI & Data Stack** | Python, FastAPI, Django, Scikit-learn, XGBoost, LightGBM, SHAP, OpenCV, MediaPipe, Pandas, NumPy |
| **Backend Routes** | `/api/chat` (Ask Malik AI), `/api/github` (GitHub REST sync + fallback), `/api/resume` (PDF download/check) |

<details>
<summary><strong>Repository Structure</strong></summary>

```text
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Rate-limited Ask Malik AI endpoint (Gemini + local grounded fallback)
│   │   ├── github/route.ts        # Live GitHub profile & repository API
│   │   └── resume/route.ts        # Direct PDF download & availability check
│   ├── projects/
│   │   ├── fraudshield-ai/        # FraudShield AI case study route
│   │   ├── halluciguard-ai/       # HalluciGuard AI case study route
│   │   ├── nrsc-research/         # NRSC/ISRO SMAP VOD research route
│   │   └── signease-ai/           # SignEase AI case study route
│   ├── globals.css                # Obsidian/crimson palette, glassmorphism & spotlight utilities
│   ├── layout.tsx                 # Fonts (Outfit, Bebas Neue, Caveat, Fira Code) & SEO metadata
│   └── page.tsx                   # Main Server Component orchestrating all sections
├── components/
│   ├── about/                     # AboutSection & 3D AI Engineer Dossier card
│   ├── achievements/              # Education & verified internship credentials
│   ├── capabilities/              # Applied AI Capabilities grid ("What I Build")
│   ├── character/                 # MalikCharacterSequence (197-frame canvas) & 2.5D fallback
│   ├── chatbot/                   # AskMalikAI & ChatWindow
│   ├── contact/                   # Direct email, social links & resume access
│   ├── experience/                # Research & Internship Timeline
│   ├── github/                    # GitHubShowcase
│   ├── hero/                      # HeroSection, LanyardIdCard, ScrollNeuralExperience & neural canvas
│   ├── layout/                    # Navbar, FloatingDock & Footer
│   ├── projects/                  # 3D tilt ProjectCard, ProjectModal, ProjectPreviewVisual & detail view
│   ├── research/                  # ResearchShowcase & interactive 9 km vs 1 km explorer
│   ├── skills/                    # The Intelligence Stack interactive explorer
│   └── ui/                        # GlassCard, GlowButton, Magnetic, ResumeButton, SpotlightCard
├── data/                          # Typed portfolio datasets (profile, experience, projects, skills)
├── lib/                           # Chatbot grounding, GitHub fetcher, motion variants & utils
└── public/
    ├── animations/malik/          # 197 sequential PNG frames (frame_0001.png .. frame_0197.png)
    ├── images/                    # Character & full-body portrait assets
    └── resume.pdf                 # Direct downloadable & viewable resume PDF
```

</details>

---

## Resume Access & Ask Malik AI

- **Instant Resume Access:** Both the Hero and Contact sections provide **Download Resume** (`/api/resume` serving `public/resume.pdf` as `Shaik_Abdul_Malik_Resume.pdf`) and **View Resume** (`/resume.pdf` opening directly in a new tab).
- **Ask Malik AI (`/api/chat`):** Interactive assistant grounded strictly in verified portfolio data (`lib/chatbot.ts`), protected by per-IP rate limiting (`20 requests/min`). When `GEMINI_API_KEY` is configured, responses synthesize via Gemini; when unset, it automatically runs in verified local Q&A mode.

---

## Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO.git
cd SHAIK-ABDUL-MALIK-PORTFOLIO

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks & Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local` or secret credentials):

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Optional | Enables live Gemini API synthesis in **Ask Malik AI** (`/api/chat`). Without it, local verified Q&A fallback runs automatically. |
| `GITHUB_TOKEN` | Optional | Public read-only GitHub token to raise REST API rate limits for `/api/github`. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical deployment URL used by `app/sitemap.ts` and `app/robots.ts`. |

---

## Deployment on Vercel

1. Push your repository to GitHub on the `main` branch.
2. Open [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import **`shaikabdulmalik1528-maker/SHAIK-ABDUL-MALIK-PORTFOLIO`**.
4. Keep **Next.js** as the Framework Preset (`npm run build`).
5. Optionally add `GEMINI_API_KEY`, `GITHUB_TOKEN`, and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
6. Click **Deploy**.

---

## Connect

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-shaikabdulmalik1528--maker-ff1e2d?style=for-the-badge&logo=github&logoColor=white)](https://github.com/shaikabdulmalik1528-maker)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-110707?style=for-the-badge&logo=linkedin&logoColor=ff4d61)](https://www.linkedin.com/in/abdul-malik-shaik-b66b45375/)
[![Email](https://img.shields.io/badge/Email-Contact-110707?style=for-the-badge&logo=gmail&logoColor=ff4d61)](mailto:shaikabdulmalik1528@gmail.com)

</div>
