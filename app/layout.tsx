import type { Metadata } from "next";
import { Bebas_Neue, Hammersmith_One } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const body = Hammersmith_One({ variable: "--font-body", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ferragosto Caffè | Kawa specialty",
  description: "Poznaj wyjątkową kawę specialty od Ferragosto Caffè.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={display.variable + " " + body.variable}>
      <body>{children}</body>
    </html>
  );
}
