import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nikhilkumar.dev"),
  title: {
    default: "Nikhil Kumar — Computer Science Student & Software Developer",
    template: "%s | Nikhil Kumar",
  },
  description:
    "Portfolio of Nikhil Kumar, a Computer Science student at NIT Patna building software with C++, Python, Java, web technologies, databases, and developer tools.",
  keywords: [
    "Nikhil Kumar",
    "Nikhil Kumar developer",
    "NIT Patna developer",
    "computer science student",
    "C++ developer",
    "Python developer",
    "software developer",
    "developer portfolio",
    "NIT Patna CSE",
  ],
  authors: [{ name: "Nikhil Kumar", url: "https://github.com/NikhilXplore" }],
  creator: "Nikhil Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nikhilkumar.dev",
    siteName: "Nikhil Kumar Portfolio",
    title: "Nikhil Kumar — Computer Science Student & Software Developer",
    description:
      "Portfolio of Nikhil Kumar, a Computer Science student at NIT Patna building software with C++, Python, Java, web technologies, databases, and developer tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Kumar — Computer Science Student & Software Developer",
    description:
      "Portfolio of Nikhil Kumar, a Computer Science student at NIT Patna building software with C++, Python, Java, web technologies, databases, and developer tools.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.university,
    },
    url: "https://nikhilkumar.dev",
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#09090c] text-[#f4f4f5] font-sans antialiased selection:bg-[#4ade80]/20 selection:text-[#4ade80]">
        {/* Subtle background layers */}
        <div className="fixed inset-0 pointer-events-none bg-grid-pattern opacity-40 z-0" />
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-[#22d3ee]/5 via-[#4ade80]/5 to-transparent blur-3xl pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
