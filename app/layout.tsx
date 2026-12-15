import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Space Grotesk sale del repo, igual que en la app (Prisma-V2.0): la versión variable (pesos 300 a
// 700), subconjunto latino. Con next/font/google el build en Netlify fallaba con Turbopack al
// procesar lo que devuelve Google Fonts; así no depende de Google al armar el sitio.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.prisma-latam.com"),
  title: "PRISMA · Todo tu programa de seguros en una sola vista",
  description:
    "Gestiona tu programa de seguros empresariales en una sola plataforma: carga de pólizas con IA, varios países y monedas, vencimientos, siniestros, TCOR y recomendaciones.",
  openGraph: {
    title: "PRISMA · Todo tu programa de seguros en una sola vista",
    description:
      "Convertimos el caos de los archivos en claridad operativa. Pólizas, siniestros, TCOR y recomendaciones de todos tus países en una sola vista.",
    url: "https://www.prisma-latam.com",
    siteName: "PRISMA",
    locale: "es_LA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
