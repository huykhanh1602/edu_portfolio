import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingNav } from "@/components/FloatingNav";
import { MobileNav } from "@/components/MobileNav";
import { MotionProvider } from "@/components/MotionProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["vietnamese", "latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-plus-jakarta-sans",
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
        <html lang="vi" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
            <body className="min-h-screen bg-paper font-sans text-ink antialiased">
                <MotionProvider>
                    {/* Desktop: floating pill navbar */}
                    <div className="no-print fixed inset-x-0 top-0 z-50 mx-auto hidden max-w-5xl px-4 pt-4 lg:block print:hidden">
                        <FloatingNav />
                    </div>
                    {/* Mobile: compact pill + animated sheet */}
                    <MobileNav />
                    <main className="portfolio-main">{children}</main>
                </MotionProvider>
            </body>
        </html>
    );
}
