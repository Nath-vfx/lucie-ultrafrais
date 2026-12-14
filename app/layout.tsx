import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucie Ultrafrais",
  description:
    "Votre nouveau commerce de proximité, pour des solutions repas ultrafrais de qualité.",
};

const FONTS = [
  "https://use.typekit.net/ron0bxd.css",
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,700&family=Poppins:wght@400;600;700&display=swap",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        {FONTS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
