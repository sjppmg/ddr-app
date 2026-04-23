import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "DDR — Gentle Soul Beauty",
  description: "Discover Yourself. Define Your Identity. Reveal Your Beauty.",
  openGraph: {
    title: "DDR — Gentle Soul Beauty",
    description: "나만의 기준을 만들어주는 3일 뷰티 프로그램",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#1F2430]">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
