import type { Metadata, Viewport } from "next";
import { Outfit, Bebas_Neue, Caveat, Fira_Code } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0404",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "Shaik Abdul Malik | AI/ML Engineer, Machine Learning Researcher & Python Developer",
  description:
    "Explore Shaik Abdul Malik's AI/ML projects, machine learning research, computer vision applications, Python development, and NRSC satellite remote sensing research.",
  keywords: [
    "Shaik Abdul Malik",
    "AI/ML Engineer",
    "Machine Learning Researcher",
    "Python Developer",
    "NRSC ISRO Intern",
    "SMAP VOD Downscaling",
    "FraudShield AI",
    "SignEase AI",
    "HalluciGuard AI",
  ],
  authors: [{ name: "Shaik Abdul Malik" }],
  openGraph: {
    type: "website",
    title:
      "Shaik Abdul Malik | AI/ML Engineer, Machine Learning Researcher & Python Developer",
    description:
      "Engineering Intelligence. Building the Future with AI. Explore projects, NRSC satellite ML research, and technical capabilities.",
    siteName: "Shaik Abdul Malik — AI/ML Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik Abdul Malik | AI/ML Engineer & Researcher",
    description:
      "From Machine Learning Research to Intelligent Real-World Applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bebasNeue.variable} ${caveat.variable} ${firaCode.variable}`}
    >
      <body className="min-h-screen bg-[#0a0404] text-[#f5f5f5] antialiased selection:bg-[#ff1e2d]/30">
        {children}
      </body>
    </html>
  );
}
