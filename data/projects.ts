export interface ProjectArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: string;
  cardDescription: string;
  cardBadges: string[];
  shortDescription: string;
  mainCapability: string;
  problemStatement: string;
  solution: string;
  features: string[];
  techStack: string[];
  architectureOverview: ProjectArchitectureNode[];
  liveDemoUrl?: string;
  githubUrl?: string;
  visualTheme: "fraudshield" | "signease" | "halluciguard" | "nrsc";
  ctaLabel: string;
  tags: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "fraudshield-ai",
    number: "01",
    slug: "fraudshield-ai",
    title: "FraudShield AI",
    category: "AI-Powered Fraud Detection System",
    cardDescription: "AI-powered fraud detection platform.",
    cardBadges: [
      "Python",
      "FastAPI",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "React",
    ],
    shortDescription:
      "An intelligent fraud detection platform combining machine learning models, explainability, and an interactive analytics dashboard to identify suspicious financial transactions.",
    mainCapability:
      "Hybrid XGBoost, LightGBM & Isolation Forest scoring with SHAP explainability and multi-tier risk routing",
    problemStatement:
      "Financial transaction streams face evolving fraud patterns where opaque black-box classifiers fail to give analysts actionable reasoning or tiered risk handling.",
    solution:
      "Built a hybrid fraud detection architecture pairing supervised gradient-boosted models (XGBoost, LightGBM) with Isolation Forest anomaly detection, SHAP explainability, Redis velocity checks, and a FastAPI + React risk monitoring dashboard.",
    features: [
      "Machine learning fraud detection",
      "Hybrid risk scoring",
      "Explainable AI using SHAP",
      "Multi-tier risk routing",
      "Transaction velocity monitoring",
      "API-based inference",
      "Risk monitoring dashboard",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "XGBoost",
      "LightGBM",
      "Isolation Forest",
      "SHAP",
      "Redis",
      "React",
      "Docker",
    ],
    architectureOverview: [
      {
        label: "Ingestion & Velocity Layer",
        detail:
          "FastAPI inference endpoint paired with Redis for transaction velocity checks.",
      },
      {
        label: "Hybrid Scoring Engine",
        detail:
          "Combines XGBoost, LightGBM, and Isolation Forest anomaly signals into unified risk scores.",
      },
      {
        label: "Explainability & Routing",
        detail:
          "Computes SHAP feature attributions and routes transactions across multi-tier risk queues.",
      },
      {
        label: "Monitoring Interface",
        detail:
          "Containerized React dashboard surfacing flagged transactions and risk drivers.",
      },
    ],
    liveDemoUrl: "https://lush-fraud-shield-pulse.base44.app",
    githubUrl: "https://github.com/shaikabdulmalik1528-maker/FraudShield-AI",
    visualTheme: "fraudshield",
    ctaLabel: "View Details",
    tags: ["Explainable AI", "Anomaly Detection", "FinTech Security"],
  },
  {
    id: "signease-ai",
    number: "02",
    slug: "signease-ai",
    title: "SignEase AI",
    category: "Computer Vision & Sign Language Learning",
    cardDescription: "Sign Language Learning and Assessment Platform.",
    cardBadges: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "FastAPI",
      "SQLite",
    ],
    shortDescription:
      "A sign language learning and assessment platform designed to support sign language recognition, learning, and interactive assessment.",
    mainCapability:
      "OpenCV & 21-point MediaPipe hand landmark recognition pipeline with practice analytics and assessment workflows",
    problemStatement:
      "Learners practicing sign language often lack immediate, structured feedback on hand posture and gesture accuracy outside instructor-led sessions.",
    solution:
      "Developed a computer vision learning laboratory powered by OpenCV, MediaPipe hand landmarks, Scikit-learn classification, FastAPI services, and SQLite session persistence.",
    features: [
      "Hand landmark detection",
      "Gesture recognition pipeline",
      "Real-time practice interface",
      "Learning assessment",
      "Session analytics",
      "Progress tracking",
      "Recommendation workflows",
    ],
    techStack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "FastAPI",
      "SQLite",
    ],
    architectureOverview: [
      {
        label: "Vision Capture & Landmarks",
        detail:
          "OpenCV video pipeline extracting 21-point MediaPipe hand landmarks per frame.",
      },
      {
        label: "Gesture Classification",
        detail:
          "Normalized landmark vectors evaluated via Scikit-learn gesture recognition models.",
      },
      {
        label: "Practice & Assessment API",
        detail:
          "FastAPI backend handling practice sessions, scoring feedback, and recommendations.",
      },
      {
        label: "Learning Analytics Store",
        detail:
          "SQLite database tracking learner progress, session history, and practice focus areas.",
      },
    ],
    liveDemoUrl: "https://sign-ease-attractive-flow.base44.app/login",
    visualTheme: "signease",
    ctaLabel: "View Details",
    tags: ["Computer Vision", "MediaPipe", "Accessibility AI"],
  },
  {
    id: "halluciguard-ai",
    number: "03",
    slug: "halluciguard-ai",
    title: "HalluciGuard AI",
    category: "Generative AI & Factual Verification Lab",
    cardDescription:
      "AI-assisted factual verification and hallucination analysis project.",
    cardBadges: [
      "Python",
      "Django",
      "Gemini API",
      "Pandas",
      "OpenPyXL",
      "SQLite",
    ],
    shortDescription:
      "An AI-assisted factual verification and hallucination analysis project designed to support more reliable AI-generated information.",
    mainCapability:
      "Comparative evaluation of Zero-shot, Few-shot, Chain-of-Thought, and Role-based prompting for factual consistency",
    problemStatement:
      "Large language models produce fluent outputs that can diverge from factual grounding depending on how prompts are structured and constrained.",
    solution:
      "Created an empirical evaluation lab in Django integrated with the Gemini API to compare prompting strategies for factual consistency and fluency, paired with Pandas and OpenPyXL research exports.",
    features: [
      "Prompt strategy comparison",
      "Zero-shot evaluation",
      "Few-shot evaluation",
      "Chain-of-thought strategy comparison",
      "Role-based prompting",
      "Factual consistency analysis",
      "Research dashboards",
      "Excel export workflows",
    ],
    techStack: [
      "Python",
      "Django",
      "Gemini API",
      "Pandas",
      "OpenPyXL",
      "SQLite",
    ],
    architectureOverview: [
      {
        label: "Prompt Experiment Runner",
        detail:
          "Executes controlled prompt variants (zero-shot, few-shot, CoT, role-based) via Gemini API.",
      },
      {
        label: "Consistency Evaluation",
        detail:
          "Structures model outputs for factual consistency and fluency comparison across strategies.",
      },
      {
        label: "Research Persistence",
        detail:
          "Django + SQLite logging experiment runs, prompt templates, and evaluation records.",
      },
      {
        label: "Data & Excel Pipeline",
        detail:
          "Pandas and OpenPyXL workflows exporting structured benchmark tables for analysis.",
      },
    ],
    liveDemoUrl: "https://fact-guard-lab.base44.app",
    visualTheme: "halluciguard",
    ctaLabel: "View Details",
    tags: ["Generative AI", "Factual Analysis", "Prompt Research"],
  },
  {
    id: "nrsc-research",
    number: "04",
    slug: "nrsc-research",
    title:
      "Machine Learning-Based Downscaling of SMAP VOD ~9 km to 1 km Using NISAR SAR and MODIS Vegetation Parameters",
    category: "NRSC / ISRO SMAP VOD Research",
    cardDescription:
      "Satellite remote sensing research investigating multi-sensor machine learning downscaling of Vegetation Optical Depth with spatial validation and geospatial outputs.",
    cardBadges: [
      "Satellite Remote Sensing",
      "SMAP Vegetation Optical Depth",
      "NISAR SAR Data",
      "MODIS Vegetation Parameters",
      "Machine Learning",
      "Spatial Validation",
      "Geospatial Outputs",
    ],
    shortDescription:
      "A satellite remote sensing research project focused on machine learning-based spatial downscaling of SMAP Vegetation Optical Depth using NISAR SAR and MODIS vegetation parameters, with spatial validation and research-oriented geospatial outputs.",
    mainCapability:
      "Multi-sensor geospatial preprocessing, ~9 km to 1 km downscaling workflow, and spatial validation across the Indo-Gangetic Plains",
    problemStatement:
      "Coarse ~9 km SMAP Vegetation Optical Depth observations limit fine-scale agricultural and ecological analysis across heterogeneous regions such as the Indo-Gangetic Plains.",
    solution:
      "Researched a Python geospatial preprocessing, multi-sensor alignment, and machine learning downscaling workflow combining SMAP VOD reference data with finer-resolution NISAR SAR and MODIS vegetation parameters toward 1 km VOD estimation.",
    features: [
      "SMAP Vegetation Optical Depth reference ingestion",
      "Multi-sensor NISAR SAR & MODIS integration",
      "Geospatial grid alignment (~9 km to 1 km)",
      "Machine learning downscaling workflow",
      "Spatial validation & data-quality inspection",
      "Indo-Gangetic Plains study focus",
    ],
    techStack: [
      "Python",
      "SMAP VOD",
      "NISAR SAR",
      "MODIS",
      "Geospatial Alignment",
      "Machine Learning",
    ],
    architectureOverview: [
      {
        label: "SMAP Reference Ingestion",
        detail:
          "Processes coarse ~9 km SMAP Vegetation Optical Depth reference observations.",
      },
      {
        label: "Multi-Sensor Fusion Prep",
        detail:
          "Aligns NISAR SAR backscatter and MODIS vegetation parameters onto target spatial grids.",
      },
      {
        label: "ML Downscaling Pipeline",
        detail:
          "Trains machine learning models mapping fine-resolution predictors to 1 km VOD predictions.",
      },
      {
        label: "Spatial Validation",
        detail:
          "Evaluates spatial consistency and data-quality constraints across the Indo-Gangetic Plains.",
      },
    ],
    visualTheme: "nrsc",
    ctaLabel: "View Research Details",
    tags: ["NRSC / ISRO", "Earth Observation", "Scientific ML"],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
