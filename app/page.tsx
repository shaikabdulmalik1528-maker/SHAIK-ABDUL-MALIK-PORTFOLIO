import fs from "fs";
import path from "path";
import { fetchGitHubShowcase } from "@/lib/github";
import { EXPERIENCES } from "@/data/experience";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingDock } from "@/components/layout/FloatingDock";
import { Footer } from "@/components/layout/Footer";
import { GlobalMouseEffects } from "@/components/ui/GlobalMouseEffects";
import { CinematicBackground } from "@/components/hero/CinematicBackground";
import { PersistentCinematicCharacter } from "@/components/character/PersistentCinematicCharacter";
import { MalikCharacterSequence } from "@/components/character/MalikCharacterSequence";
import { HeroSection } from "@/components/hero/HeroSection";
import { ScrollNeuralExperience } from "@/components/hero/ScrollNeuralExperience";
import { AboutSection } from "@/components/about/AboutSection";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ResearchShowcase } from "@/components/research/ResearchShowcase";
import { GitHubShowcase } from "@/components/github/GitHubShowcase";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { AskMalikAI } from "@/components/chatbot/AskMalikAI";

export const revalidate = 1800;

export default async function HomePage() {
  const publicDir = path.join(process.cwd(), "public");

  const resumeAvailable =
    fs.existsSync(path.join(publicDir, "resume.pdf")) ||
    fs.existsSync(path.join(publicDir, "resume", "Shaik_Abdul_Malik_Resume.pdf"));

  const mainCharacterAvailable = fs.existsSync(
    path.join(publicDir, "images", "malik-character-main.jpg")
  );

  const profileCharacterAvailable = fs.existsSync(
    path.join(publicDir, "images", "malik-character-profile.jpg")
  );

  const hasFullPortrait = fs.existsSync(
    path.join(publicDir, "images", "malik-profile-full.jpg")
  );

  // Detect extracted 197 sequential frames in public/animations/malik/
  const malikAnimDir = path.join(publicDir, "animations", "malik");
  let malikFrameCount = 0;
  let malikFrameExt: "png" | "jpg" = "png";
  if (fs.existsSync(malikAnimDir)) {
    const files = fs.readdirSync(malikAnimDir);
    const pngFrames = files.filter((f) => /^frame_\d{4}\.png$/i.test(f));
    const jpgFrames = files.filter((f) => /^frame_\d{4}\.jpg$/i.test(f));
    if (pngFrames.length > 0) {
      malikFrameCount = pngFrames.length;
      malikFrameExt = "png";
    } else if (jpgFrames.length > 0) {
      malikFrameCount = jpgFrames.length;
      malikFrameExt = "jpg";
    }
  }

  const availableCertificates: Record<string, string> = {};
  for (const exp of EXPERIENCES) {
    if (exp.certificatePath) {
      const normalized = exp.certificatePath.replace(/^\//, "");
      if (fs.existsSync(path.join(publicDir, normalized))) {
        availableCertificates[exp.id] = exp.certificatePath;
      }
    }
  }

  const githubData = await fetchGitHubShowcase();

  return (
    <div className="relative min-h-screen bg-[#0a0404] text-white">
      {malikFrameCount > 0 ? (
        <MalikCharacterSequence
          totalFrames={malikFrameCount}
          frameExtension={malikFrameExt}
        />
      ) : (
        <PersistentCinematicCharacter
          mainImageAvailable={mainCharacterAvailable}
          profileImageAvailable={profileCharacterAvailable}
        />
      )}
      <CinematicBackground fixed />
      <GlobalMouseEffects />
      <Navbar />

      <main className="relative z-10">
        <HeroSection resumeAvailable={resumeAvailable} />
        <ScrollNeuralExperience />
        <AboutSection hasPortrait={hasFullPortrait} />
        <CapabilitiesSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <SkillsSection />
        <ResearchShowcase />
        <GitHubShowcase initialData={githubData} />
        <AchievementsSection availableCertificates={availableCertificates} />
        <ContactSection resumeAvailable={resumeAvailable} />
      </main>

      <Footer />
      <FloatingDock />
      <AskMalikAI />
    </div>
  );
}
