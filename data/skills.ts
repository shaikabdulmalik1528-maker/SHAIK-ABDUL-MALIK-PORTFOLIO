export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & MACHINE LEARNING",
    subtitle: "Core modeling paradigms, vision & explainability",
    skills: [
      { name: "Machine Learning", context: "Tabular & geospatial prediction pipelines" },
      { name: "Model Evaluation", context: "Precision, recall, F1-score & spatial validation" },
      { name: "Explainable AI", context: "SHAP attribution for transparent decisions" },
      { name: "Applied AI", context: "Fraud detection, factual verification & learning tools" },
      { name: "Computer Vision", context: "Landmark detection & gesture analysis" },
      { name: "Deep Learning Fundamentals", context: "Neural classification workflows" },
    ],
  },
  {
    id: "programming",
    title: "PROGRAMMING",
    subtitle: "Languages powering ML pipelines & web interfaces",
    skills: [
      { name: "Python", context: "Primary language for ML, CV & geospatial scripts" },
      { name: "SQL", context: "Relational querying & SQLite persistence" },
      { name: "JavaScript", context: "Interactive web interfaces" },
      { name: "TypeScript", context: "Type-safe full-stack UI engineering" },
    ],
  },
  {
    id: "ml-tools",
    title: "ML FRAMEWORKS",
    subtitle: "Specialized modeling & vision libraries",
    skills: [
      { name: "Scikit-learn", context: "Classical ML, preprocessing & metrics" },
      { name: "XGBoost", context: "Gradient boosted fraud detection" },
      { name: "LightGBM", context: "High-speed tabular risk modeling" },
      { name: "SHAP", context: "Feature contribution explanations" },
      { name: "OpenCV", context: "Frame processing & vision pipelines" },
      { name: "MediaPipe", context: "Real-time hand landmark extraction" },
    ],
  },
  {
    id: "backend-web",
    title: "BACKEND",
    subtitle: "APIs, persistence & ML model serving",
    skills: [
      { name: "FastAPI", context: "Low-latency Python inference APIs" },
      { name: "Django", context: "Research lab backends & experiment tracking" },
      { name: "REST APIs", context: "Structured service endpoints" },
      { name: "SQLite", context: "Lightweight embedded persistence" },
    ],
  },
  {
    id: "frontend",
    title: "FRONTEND",
    subtitle: "Modern interactive web & dashboard engineering",
    skills: [
      { name: "React", context: "Interactive dashboards & AI interfaces" },
      { name: "Next.js", context: "App Router web architecture" },
      { name: "Tailwind CSS", context: "Responsive dark obsidian design systems" },
    ],
  },
  {
    id: "data-science",
    title: "DATA SCIENCE",
    subtitle: "Preparation, geospatial alignment & analysis",
    skills: [
      { name: "Pandas", context: "Dataframes, cleaning & research exports" },
      { name: "NumPy", context: "Vectorized numerical & raster array operations" },
      { name: "Geospatial Data Processing", context: "SMAP, NISAR SAR & MODIS grid workflows" },
    ],
  },
  {
    id: "engineering-tools",
    title: "TOOLS",
    subtitle: "Version control, containers & workflows",
    skills: [
      { name: "Git", context: "Source control & reproducible branches" },
      { name: "GitHub", context: "Open-source repositories & collaboration" },
      { name: "Docker Fundamentals", context: "Containerized ML service packaging" },
      { name: "VS Code", context: "Primary engineering environment" },
    ],
  },
];
