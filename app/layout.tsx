import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV Generator — Créez votre CV professionnel en PDF",
  description:
    "Générez un CV professionnel en PDF en quelques minutes. Choisissez parmi 3 templates modernes, remplissez vos informations et téléchargez instantanément.",
  keywords: ["CV", "générateur CV", "curriculum vitae", "PDF", "template CV"],
  openGraph: {
    title: "CV Generator — Créez votre CV professionnel en PDF",
    description:
      "Générez un CV professionnel en PDF en quelques minutes avec 3 templates modernes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
