import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { MotionProvider } from "@/components/MotionProvider";

const beVietnamPro = Be_Vietnam_Pro({
    subsets: ["vietnamese", "latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-be-vietnam-pro",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["vietnamese", "latin"],
    weight: ["400", "500", "600"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Portfolio môn học — Vũ Huy Khánh | Nhập môn Công nghệ số & AI (UET - VNU)",
    description:
        "Portfolio môn học Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo — Trường Đại học Công nghệ, ĐHQGHN (UET - VNU). Hệ thống 6 nhiệm vụ thực hành: quản lý dữ liệu số, tìm kiếm học thuật nâng cao và viết Prompt có cấu trúc.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi" className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}>
            <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
                <MotionProvider>
                    <div className="portfolio-shell flex min-h-screen flex-col lg:flex-row">
                        <Sidebar />
                        <MobileNav />
                        <main className="portfolio-main flex-1 lg:ml-72">
                            <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
                                {children}
                            </div>
                        </main>
                    </div>
                </MotionProvider>
            </body>
        </html>
    );
}
