import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";
import { profileInfo } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";
import { ReflectionQuotes } from "@/components/ReflectionQuotes";
import { SummarySections } from "@/components/SummarySections";

export const metadata: Metadata = {
    title: `Tổng kết | ${profileInfo.siteTitle}`,
    description:
        "Đúc kết kỹ năng đạt được, tự đánh giá quá trình học tập và định hướng ứng dụng AI trong tương lai.",
};

export default function SummaryPage() {
    return (
        <div className="min-h-screen bg-paper pt-24 pb-20 md:pt-28">
            {/* Dark rounded header */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="no-print print:hidden mb-4 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-150 hover:text-flame"
                    >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                        Quay lại Trang chủ
                    </Link>
                    <PrintButton href="/print" label="Xuất PDF trọn bộ" />
                </div>

                <header className="night-section relative overflow-hidden rounded-3xl bg-night p-8 text-night-ink md:p-10">
                    <div
                        aria-hidden
                        className="pointer-events-none print:hidden absolute -top-20 -right-16 h-64 w-64 rounded-full bg-flame/20 blur-3xl"
                    />
                    <div className="relative">
                        <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-flame/40 bg-flame/15 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-arch-soft uppercase">
                            <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
                            Tổng kết học phần
                        </span>
                        <h1 className="mt-5 max-w-3xl text-3xl leading-[1.15] font-bold tracking-tight text-night-ink md:text-5xl">
                            Đúc kết kỹ năng &{" "}
                            <span className="text-flame">Định hướng phát triển</span>
                        </h1>
                        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-night-muted md:text-base">
                            Tổng hợp những năng lực cốt lõi đã tích lũy qua môn{" "}
                            <strong className="font-semibold text-night-ink">
                                {profileInfo.courseName}
                            </strong>{" "}
                            tại {profileInfo.university}, kèm bảng tự đánh giá và kế hoạch ứng dụng
                            Trí tuệ nhân tạo trong học tập và công việc tương lai.
                        </p>
                    </div>
                </header>
            </div>

            {/* Light reading column */}
            <div className="mx-auto mt-6 max-w-3xl px-4 sm:px-6">
                <SummarySections />
                <div className="mt-6">
                    <ReflectionQuotes />
                </div>
            </div>
        </div>
    );
}
