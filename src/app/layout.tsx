import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "EPCore | Automotive Software Ecosystem",
  description: "OEM Parts, Wiring Diagrams, Online Programming & Diagnostic Tools — built for real workshops and real results.",
  keywords: ["automotive software", "OEM parts", "diagnostics", "wiring diagrams", "online programming", "EPCore"],
  openGraph: {
    title: "EPCore | Automotive Software Ecosystem",
    description: "OEM Parts, Wiring Diagrams, Online Programming & Diagnostic Tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} font-sans antialiased bg-[#080808] text-white`}>
        {children}
      </body>
    </html>
  );
}
