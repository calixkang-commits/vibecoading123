import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "바이브코딩 | AI로 만드는 MVP & 프로토타입",
  description:
    "AI와 함께 아이디어를 48시간 안에 프로토타입으로. 바이브코딩으로 실행 가능한 제품을 만듭니다.",
  keywords: [
    "바이브코딩",
    "Vibe Coding",
    "AI 개발",
    "MVP 제작",
    "프로토타입",
    "Cursor",
  ],
  openGraph: {
    title: "바이브코딩 | AI로 만드는 MVP & 프로토타입",
    description: "AI와 함께 아이디어를 실행 가능한 제품으로.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={spaceGrotesk.variable}>
      <body className="font-sans">
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
