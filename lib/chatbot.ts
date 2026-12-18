import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";

export interface ChatResponsePayload {
  reply: string;
  mode: "gemini" | "local-grounded";
  notice?: string;
}

export const SUGGESTED_QUESTIONS: string[] = [
  "What AI projects has Malik built?",
  "Tell me about his NRSC research.",
  "What technologies does he work with?",
  "Explain FraudShield AI.",
  "What are his internship experiences?",
  "How can I contact him?",
  "Where can I find his GitHub profile?",
];

export function buildPortfolioSystemContext(): string {
  const experienceText = EXPERIENCES.map(
    (exp) =>
      `- ${exp.role} at ${exp.organization} (${exp.period})${
        exp.projectTitle ? ` — Project: ${exp.projectTitle}` : ""
      }. Highlights: ${exp.highlights.join("; ")}`
  ).join("\n");

  const projectsText = PROJECTS.map(
    (p) =>
      `- ${p.title} (${p.category}): ${p.shortDescription} Tech: ${p.techStack.join(
        ", "
      )}. Features: ${p.features.join(", ")}.${
        p.liveDemoUrl ? ` Live Demo: ${p.liveDemoUrl}.` : ""
      }${p.githubUrl ? ` GitHub: ${p.githubUrl}.` : ""}`
  ).join("\n");

  const skillsText = SKILL_CATEGORIES.map(
    (c) => `- ${c.title}: ${c.skills.map((s) => s.name).join(", ")}`
  ).join("\n");

  return `You are "Ask Malik AI", the verified portfolio assistant for ${PROFILE.displayName}.
Answer strictly and concisely using ONLY the verified portfolio facts below.
Do NOT invent degrees, awards, publications, metrics, percentages, or unverified personal details.
Present Malik accurately as a final-year B.Tech CSE (AI & ML) student graduating in 2027 (CGPA 8.3) with research and internship experience.
If a question asks about something not in the verified context, say clearly that it is not listed in his verified portfolio and offer to share his email (${PROFILE.email}) or LinkedIn/GitHub links.

IDENTITY:
- Name: ${PROFILE.displayName}
- Title: ${PROFILE.professionalTitle}
- Location: ${PROFILE.location}
- Education: ${PROFILE.education.degree}, Specialization: ${PROFILE.education.specialization}, Graduation: ${PROFILE.education.graduation}, CGPA: ${PROFILE.education.cgpa}
- Summary: ${PROFILE.summary}
- Email: ${PROFILE.email}
- GitHub: ${PROFILE.githubUrl}
- LinkedIn: ${PROFILE.linkedinUrl}

EXPERIENCE & RESEARCH:
${experienceText}

PROJECTS:
${projectsText}

TECHNICAL STACK:
${skillsText}`;
}

export function answerLocally(query: string): ChatResponsePayload {
  const q = query.toLowerCase().trim();

  if (
    q.includes("fraudshield") ||
    q.includes("fraud") ||
    q.includes("shap") ||
    q.includes("xgboost")
  ) {
    const p = PROJECTS.find((item) => item.id === "fraudshield-ai")!;
    return {
      mode: "local-grounded",
      reply: `**${p.title}** (${p.category})\n\n${p.shortDescription}\n\n• **Key capabilities:** ${p.features.join(", ")}\n• **Tech stack:** ${p.techStack.join(", ")}\n• **Live Demo:** ${p.liveDemoUrl}\n• **GitHub:** ${p.githubUrl}`,
    };
  }

  if (
    q.includes("signease") ||
    q.includes("sign language") ||
    q.includes("gesture") ||
    q.includes("mediapipe")
  ) {
    const p = PROJECTS.find((item) => item.id === "signease-ai")!;
    return {
      mode: "local-grounded",
      reply: `**${p.title}** (${p.category})\n\n${p.shortDescription}\n\n• **Key capabilities:** ${p.features.join(", ")}\n• **Tech stack:** ${p.techStack.join(", ")}\n• **Live Demo:** ${p.liveDemoUrl}`,
    };
  }

  if (
    q.includes("halluciguard") ||
    q.includes("factual") ||
    q.includes("prompt") ||
    q.includes("llm") ||
    q.includes("generative")
  ) {
    const p = PROJECTS.find((item) => item.id === "halluciguard-ai")!;
    return {
      mode: "local-grounded",
      reply: `**${p.title}** (${p.category})\n\n${p.shortDescription}\n\n• **Evaluated strategies & features:** ${p.features.join(", ")}\n• **Tech stack:** ${p.techStack.join(", ")}\n• **Live Demo:** ${p.liveDemoUrl}`,
    };
  }

  if (
    q.includes("nrsc") ||
    q.includes("isro") ||
    q.includes("smap") ||
    q.includes("vod") ||
    q.includes("nisar") ||
    q.includes("modis") ||
    q.includes("satellite") ||
    q.includes("research")
  ) {
    const nrsc = EXPERIENCES[0];
    return {
      mode: "local-grounded",
      reply: `**${nrsc.role} — ${nrsc.organization}** (${nrsc.period})\n\n**Project:** ${nrsc.projectTitle}\n\n${nrsc.description}\n\n**Key work:**\n${nrsc.highlights
        .map((h) => `• ${h}`)
        .join("\n")}`,
    };
  }

  if (
    q.includes("project") ||
    q.includes("built") ||
    q.includes("build") ||
    q.includes("portfolio")
  ) {
    return {
      mode: "local-grounded",
      reply: `Malik has built and researched four featured AI/ML systems:\n\n${PROJECTS.map(
        (p) => `• **${p.title}** — ${p.category}: ${p.shortDescription}`
      ).join("\n\n")}\n\nExplore the case-study cards in the Projects section to inspect architectures and live demos.`,
    };
  }

  if (
    q.includes("tech") ||
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tool") ||
    q.includes("python") ||
    q.includes("framework")
  ) {
    return {
      mode: "local-grounded",
      reply: `Malik's **Intelligent Tech Stack** spans:\n\n${SKILL_CATEGORIES.map(
        (c) => `• **${c.title}:** ${c.skills.map((s) => s.name).join(", ")}`
      ).join("\n")}`,
    };
  }

  if (
    q.includes("interest") ||
    q.includes("about") ||
    q.includes("who") ||
    q.includes("education") ||
    q.includes("cgpa") ||
    q.includes("b.tech") ||
    q.includes("degree")
  ) {
    return {
      mode: "local-grounded",
      reply: `**${PROFILE.displayName}** is a final-year **${PROFILE.education.degree}** student specializing in **${PROFILE.education.specialization}** (Graduating **${PROFILE.education.graduation}**, CGPA **${PROFILE.education.cgpa}**), based in ${PROFILE.location}.\n\nHis interests span **AI and Machine Learning engineering, practical AI development, computer vision, applied ML research, and satellite remote sensing research**.`,
    };
  }

  if (
    q.includes("experience") ||
    q.includes("intern") ||
    q.includes("bserc") ||
    q.includes("infosys") ||
    q.includes("harvinn")
  ) {
    return {
      mode: "local-grounded",
      reply: `Malik's verified experience & internships:\n\n${EXPERIENCES.map(
        (e) =>
          `• **${e.role}** at **${e.organization}** (${e.period}) — ${e.highlights
            .slice(0, 2)
            .join("; ")}.`
      ).join("\n")}`,
    };
  }

  if (q.includes("github") || q.includes("repo") || q.includes("code")) {
    return {
      mode: "local-grounded",
      reply: `You can explore Malik's repositories on GitHub at **${PROFILE.githubUrl}**.\n\nFeatured repository: **FraudShield AI** (${PROJECTS[0].githubUrl}). Live repository data is also synced in the GitHub section.`,
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("connect") ||
    q.includes("hire")
  ) {
    return {
      mode: "local-grounded",
      reply: `You can connect with **${PROFILE.displayName}** through:\n\n• **Email:** ${PROFILE.email}\n• **LinkedIn:** ${PROFILE.linkedinUrl}\n• **GitHub:** ${PROFILE.githubUrl}\n\nHe is open to AI/ML opportunities, research collaborations, internships, and engineering projects.`,
    };
  }

  return {
    mode: "local-grounded",
    reply: `I can answer questions grounded in **${PROFILE.displayName}**'s verified portfolio — including his **NRSC (ISRO)** SMAP VOD research, **BSERC Def-Space**, **Infosys Springboard**, **Harvinn Technologies**, projects (**FraudShield AI**, **SignEase AI**, **HalluciGuard AI**, **SMAP VOD Downscaling**), technical stack, education (B.Tech CSE AI & ML, 2027, CGPA 8.3), and contact links.\n\nTry asking one of the suggested questions below!`,
  };
}
