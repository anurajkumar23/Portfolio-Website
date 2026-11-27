import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PROFILE } from "@/data/portfolioData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anurajkumar23.vercel.app"),
  title:
    "Anuraj Kumar — Co-Founder, Observation Labs LLP | Full-Spectrum IT & AI Product Engineer",
  description:
    "Portfolio of Anuraj Kumar — Co-Founder at Observation Labs LLP & Senior Software Developer. End-to-end IT & software delivery: websites, mobile apps, custom CRM/ERP software, AI/ML, DevOps, SEO, and game development.",
  keywords: [
    "Anuraj Kumar",
    "Observation Labs LLP",
    "Co-Founder",
    "Website Development",
    "App Development",
    "Custom CRM ERP Software",
    "AI ML Engineer",
    "DevOps AWS",
    "Technical SEO",
    "Game Development",
    "Next.js TypeScript",
  ],
  authors: [{ name: "Anuraj Kumar", url: "https://observationlabs.in/" }],
  openGraph: {
    type: "website",
    url: "https://anurajkumar23.vercel.app/",
    title: "Anuraj Kumar — Co-Founder, Observation Labs LLP",
    description:
      "End-to-end IT & Product Engineering: Websites, Mobile Apps, Custom CRM/ERP Software, AI/ML, DevOps, SEO & Game Development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuraj Kumar — Co-Founder, Observation Labs LLP",
    description:
      "Co-Founder at Observation Labs LLP. Websites, Apps, Custom CRM/ERP, AI/ML, DevOps, SEO & Game Development.",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230B0B12'/%3E%3Ccircle cx='50' cy='14' r='5' fill='%237C3AED'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23FFFFFF' font-family='Arial, sans-serif' font-size='26' font-weight='700'%3EAK%3C/text%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Co-Founder & Full-Stack / AI Software Engineer",
  url: "https://anurajkumar23.vercel.app/",
  email: PROFILE.email,
  telephone: PROFILE.phoneDisplay,
  worksFor: {
    "@type": "Organization",
    name: "Observation Labs LLP",
    url: PROFILE.companyUrl,
  },
  sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl, PROFILE.companyUrl],
  knowsAbout: [
    "Website Development",
    "Mobile App Development",
    "Custom CRM and ERP Software",
    "AI and Machine Learning",
    "DevOps and AWS Cloud",
    "Technical SEO",
    "Game Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans bg-[#FAF9F6] text-[#0B0B12] antialiased selection:bg-violet-600 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
