import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Massaoudi Mohammed - Développeur Web Full Stack | CV Dynamique",
  description: "CV interactif de Massaoudi Mohammed - Docteur en Sciences & Développeur Web Full Stack. Spécialisé en React, Next.js, Node.js. Recherche active d'emploi en développement web.",
  keywords: "développeur web, React, Next.js, Node.js, JavaScript, TypeScript, CV, portfolio, Massaoudi Mohammed",
  authors: [{ name: "Massaoudi Mohammed" }],
  creator: "Massaoudi Mohammed",
  openGraph: {
    title: "Massaoudi Mohammed - Développeur Web Full Stack",
    description: "CV interactif de Massaoudi Mohammed - Docteur en Sciences & Développeur Web Full Stack",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Massaoudi Mohammed - Développeur Web Full Stack",
    description: "CV interactif de Massaoudi Mohammed - Docteur en Sciences & Développeur Web Full Stack",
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
    <html lang="fr">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
    );
}
