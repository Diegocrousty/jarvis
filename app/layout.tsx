import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Evolvia — Votre présence en ligne. En 3 jours.",
  description:
    "Evolvia crée votre site web professionnel en 3 jours. IA native, design sur mesure, résultats garantis. À partir de 490€.",
  keywords: [
    "site web artisan",
    "création site internet",
    "agence web IA",
    "site web professionnel",
    "site web plombier",
    "site web électricien",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-dark text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
