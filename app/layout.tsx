import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gričko Grill — Roštilj, žar i dim | Zadar",
  description:
    "Gričko Grill, Zadar — roštiljarnica na živoj vatri. Ćevapi, ražnjići, pljeskavice i burgeri s roštilja. Poštene porcije, poštene cijene. 4.5★ · 541 recenzija.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${anton.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
