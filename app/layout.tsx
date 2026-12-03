import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.scss";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description = "Fictional perfume house. Open the bottle in 3D, follow its notes and raw materials.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Aurelle",
  description,
  openGraph: { title: "Aurelle", description, type: "website" },
  twitter: { card: "summary_large_image", title: "Aurelle", description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
