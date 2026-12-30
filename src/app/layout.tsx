import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingNav } from "@/components/FloatingNav";
import { MobileNav } from "@/components/MobileNav";
import { MotionProvider } from "@/components/MotionProvider";
import { profileInfo } from "@/data/portfolio";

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
    title: profileInfo.siteTitle,
    description: profileInfo.siteDescription,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="vi"
            data-scroll-behavior="smooth"
            className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
        >
            <body className="min-h-screen bg-paper font-sans text-ink antialiased">
                <MotionProvider>
                    {/* Desktop: floating pill navbar */}
                    <div className="no-print fixed inset-x-0 top-4 z-50 mx-auto hidden max-w-5xl px-4 lg:block print:hidden">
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
