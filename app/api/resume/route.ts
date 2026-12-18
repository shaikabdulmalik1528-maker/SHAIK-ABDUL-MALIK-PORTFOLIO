import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const PRIMARY_RESUME_FILE = path.join(process.cwd(), "public", "resume.pdf");
const LEGACY_RESUME_FILE = path.join(
  process.cwd(),
  "public",
  "resume",
  "Shaik_Abdul_Malik_Resume.pdf"
);

function resolveResumeFile(): string | null {
  if (fs.existsSync(PRIMARY_RESUME_FILE)) return PRIMARY_RESUME_FILE;
  if (fs.existsSync(LEGACY_RESUME_FILE)) return LEGACY_RESUME_FILE;
  return null;
}

export async function GET(req: NextRequest) {
  const resumePath = resolveResumeFile();
  const exists = Boolean(resumePath);
  const checkOnly = req.nextUrl.searchParams.get("check") === "1";
  const inlineView = req.nextUrl.searchParams.get("view") === "1";

  if (checkOnly) {
    return NextResponse.json({
      available: exists,
      path: "/resume.pdf",
    });
  }

  if (!resumePath) {
    return NextResponse.json(
      {
        available: false,
        expectedPath: "public/resume.pdf",
        message: "Resume PDF is not available at public/resume.pdf.",
      },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(resumePath);
  const disposition = inlineView ? "inline" : "attachment";

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="Shaik_Abdul_Malik_Resume.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
