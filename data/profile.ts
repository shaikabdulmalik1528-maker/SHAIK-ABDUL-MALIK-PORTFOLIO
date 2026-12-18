export interface EducationInfo {
  degree: string;
  specialization: string;
  graduation: string;
  cgpa: string;
  location: string;
  experienceSummary: string;
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  shortName: string;
  availabilityLabel: string;
  professionalTitle: string;
  roles: string[];
  heroTopLabel: string;
  heroHeadingLines: [string, string];
  heroSubheading: string;
  heroSupportingText: string;
  portfolioBranding: string;
  primaryTagline: string;
  secondaryTagline: string;
  summary: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  journeySteps: string[];
  location: string;
  email: string;
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string;
  resumePublicPath: string;
  education: EducationInfo;
}

export const PROFILE: ProfileData = {
  fullName: "SHAIK ABDUL MALIK",
  displayName: "Shaik Abdul Malik",
  shortName: "MALIK",
  availabilityLabel: "Open to AI/ML Opportunities & Research",
  professionalTitle:
    "AI/ML Engineer | Machine Learning Researcher | Python Developer",
  roles: [
    "AI/ML Engineer",
    "Machine Learning Researcher",
    "Python Developer",
  ],
  heroTopLabel: "AI/ML ENGINEERING • APPLIED RESEARCH • COMPUTER VISION",
  heroHeadingLines: ["ENGINEERING", "INTELLIGENCE."],
  heroSubheading:
    "Building intelligent systems through machine learning, AI engineering, computer vision, and applied research.",
  heroSupportingText:
    "I build practical AI solutions, develop machine learning systems, and explore research-driven technology that transforms data into intelligence.",
  portfolioBranding: "CINEMATIC DARK CRIMSON AI PORTFOLIO",
  primaryTagline: "Building Intelligence. Engineering Impact.",
  secondaryTagline:
    "From Machine Learning Research to Intelligent Real-World Applications.",
  summary:
    "Final-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, graduating in 2027, with research internship experience at NRSC (ISRO) and hands-on experience building AI applications, fraud detection engines, computer vision platforms, and intelligent research tools.",
  aboutHeading: "Building Intelligence. Engineering Impact.",
  aboutParagraphs: [
    "I am a final-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. My work focuses on building practical AI systems, machine learning applications, computer vision solutions, and research-driven engineering projects.",
    "I enjoy combining software engineering, data science, and applied machine learning to build intelligent and useful technology — spanning satellite remote sensing research, explainable fraud detection, sign language computer vision, and AI evaluation workflows.",
  ],
  journeySteps: ["LEARN", "RESEARCH", "BUILD", "INNOVATE"],
  location: "Andhra Pradesh, India",
  email: "shaikabdulmalik1528@gmail.com",
  githubUrl: "https://github.com/shaikabdulmalik1528-maker",
  githubUsername: "shaikabdulmalik1528-maker",
  linkedinUrl: "https://www.linkedin.com/in/abdul-malik-shaik-b66b45375/",
  resumePublicPath: "/resume.pdf",
  education: {
    degree: "B.Tech Computer Science Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    graduation: "2027",
    cgpa: "8.3",
    location: "India",
    experienceSummary: "AI/ML Research & Internship Experience",
  },
};
