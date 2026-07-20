import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "MoveBangkok — One pass to every studio in Bangkok",
  description:
    "Discover and book dance, pole, pilates, yoga, muay thai, aerial, music and acting studios across Bangkok. One pass, every discipline — for locals and travellers.",
  keywords: [
    "Bangkok",
    "yoga",
    "pilates",
    "pole",
    "dance",
    "muay thai",
    "ClassPass Bangkok",
    "wellness",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
