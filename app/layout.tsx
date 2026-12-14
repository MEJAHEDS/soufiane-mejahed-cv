import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

const title = "Soufiane Mejahed, ingénieur logiciel data et IA";
const description =
  "Ingénieur logiciel à Paris : pipelines de données, APIs backend et agents IA. Créateur de Plein du Jour.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://soufianemejahed.com"),
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "profile", url: "/", locale: "fr_FR", images: ["/badge_pic.png"] },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#0B1222" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans bg-page text-[#AAB4C8] antialiased">{children}</body>
    </html>
  );
}
