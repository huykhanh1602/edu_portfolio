import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Portfolio — Vũ Huy Khánh | UET - VNU",
  description:
    "Digital Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo — Trường Đại học Công nghệ, ĐHQGHN (UET - VNU).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#E4E4E7] antialiased">
        <div className="portfolio-shell flex min-h-screen flex-col lg:flex-row">
          <Sidebar />
          <MobileNav />
          <main className="portfolio-main flex-1 lg:ml-72">
            <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
