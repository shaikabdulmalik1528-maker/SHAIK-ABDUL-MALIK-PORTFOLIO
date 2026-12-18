export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  shortOrg: string;
  period: string;
  projectTitle?: string;
  description?: string;
  highlights: string[];
  tags: string[];
  type: "research" | "internship" | "leadership";
  certificatePath?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nrsc-isro",
    role: "Machine Learning Research Intern",
    organization: "National Remote Sensing Centre (NRSC), ISRO",
    shortOrg: "NRSC / ISRO",
    period: "15 September 2026 – 15 December 2026",
    projectTitle:
      "Machine Learning-Based Downscaling of SMAP VOD ~9 km to 1 km Using NISAR SAR and MODIS Vegetation Parameters",
    description:
      "Worked on a satellite remote sensing and machine learning research project focused on vegetation optical depth downscaling across the Indo-Gangetic Plains.",
    highlights: [
      "Worked with SMAP Vegetation Optical Depth reference data",
      "Explored downscaling from approximately 9 km to 1 km spatial resolution",
      "Worked with NISAR SAR and MODIS vegetation parameters",
      "Developed Python-based geospatial preprocessing and data alignment workflows",
      "Investigated spatial validation and data-quality constraints",
      "Supported scientific evaluation of downscaled vegetation optical depth products",
    ],
    tags: [
      "Python",
      "SMAP VOD",
      "NISAR SAR",
      "MODIS",
      "Geospatial ML",
      "Indo-Gangetic Plains",
    ],
    type: "research",
  },
  {
    id: "bserc-def-space",
    role: "AI/ML Research Intern",
    organization: "BSERC Def-Space Summer Internship Programme 2026",
    shortOrg: "BSERC Def-Space",
    period: "June 2026 – August 2026",
    highlights: [
      "Worked with AI/ML and deep learning classification workflows",
      "Explored model evaluation using precision, recall, and F1-score",
      "Used Python-based data processing tools",
      "Worked with NumPy, Pandas, and OpenCV",
    ],
    tags: ["Deep Learning", "Classification", "NumPy", "Pandas", "OpenCV"],
    type: "internship",
  },
  {
    id: "infosys-springboard",
    role: "AI/ML Track Virtual Internship",
    organization: "Infosys Springboard",
    shortOrg: "Infosys Springboard",
    period: "June 2026 – August 2026",
    highlights: [
      "Explored supervised machine learning and computer vision workflows",
      "Worked with Scikit-learn and PyTorch",
      "Applied exploratory data analysis",
      "Explored FastAPI and SQLite-based application workflows",
    ],
    tags: ["Scikit-learn", "PyTorch", "EDA", "FastAPI", "SQLite"],
    type: "internship",
  },
  {
    id: "harvinn-ambassador",
    role: "Campus Ambassador",
    organization: "Harvinn Technologies",
    shortOrg: "Harvinn Technologies",
    period: "Verified Role",
    highlights: [
      "Selected Campus Ambassador representing Harvinn Technologies",
    ],
    tags: ["Campus Ambassador", "Harvinn Technologies"],
    type: "leadership",
  },
];
