import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, CheckCircle2, ClipboardCheck, Rocket } from "lucide-react";
import { futureDirections, profileInfo, selfAssessmentRows, summarySkills } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
    title: "Tổng kết | Portfolio môn học — Vũ Huy Khánh",
    description:
        "Đúc kết kỹ năng đạt được, tự đánh giá quá trình học tập và định hướng ứng dụng AI trong tương lai.",
};

const CARD = "print-card avoid-break rounded-3xl border border-hairline bg-white p-6";
const H2 = "flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl";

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
                    <PrintButton label="Xuất PDF trang Tổng kết" />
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
            <div className="mx-auto mt-6 max-w-3xl space-y-6 px-4 sm:px-6">
                {/* Skills */}
                <section className="space-y-4">
                    <h2 className={H2}>1. Kỹ năng đạt được</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {summarySkills.map((skill) => (
                            <article key={skill.title} className={CARD}>
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-base font-semibold text-ink">
                                        {skill.title}
                                    </h3>
                                    <span className="print-badge shrink-0 rounded-full border border-flame/30 bg-flame/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-flame">
                                        {skill.level}
                                    </span>
                                </div>
                                <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                                    {skill.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Self-assessment */}
                <section className={CARD}>
                    <h2 className={H2}>
                        <ClipboardCheck className="h-5 w-5 text-flame" strokeWidth={1.75} />
                        2. Tự đánh giá theo tiêu chí Rubric
                    </h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-hairline font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                    <th className="py-2.5 pr-4 font-semibold">Tiêu chí</th>
                                    <th className="px-4 py-2.5 font-semibold">Mục tiêu Mức 4</th>
                                    <th className="px-4 py-2.5 font-semibold">Trạng thái</th>
                                    <th className="py-2.5 pl-4 font-semibold">Minh chứng</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline">
                                {selfAssessmentRows.map((row) => (
                                    <tr key={row.criterion}>
                                        <td className="py-3 pr-4 align-top font-medium text-ink">
                                            {row.criterion}
                                        </td>
                                        <td className="print-muted px-4 py-3 align-top text-ink-muted">
                                            {row.target}
                                        </td>
                                        <td className="px-4 py-3 align-top">
                                            <span className="print-badge inline-flex items-center gap-1 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-[#16A34A]">
                                                <CheckCircle2
                                                    className="h-3 w-3"
                                                    strokeWidth={1.75}
                                                />
                                                {row.currentStatus}
                                            </span>
                                        </td>
                                        <td className="print-muted py-3 pl-4 align-top text-ink-muted">
                                            {row.evidence}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Future roadmap */}
                <section className="space-y-4">
                    <h2 className={H2}>
                        <Rocket className="h-5 w-5 text-flame" strokeWidth={1.75} />
                        3. Định hướng ứng dụng AI & công nghệ số
                    </h2>
                    <div className="space-y-3">
                        {futureDirections.map((item) => (
                            <article key={item.horizon} className={CARD}>
                                <p className="kicker">{item.horizon}</p>
                                <h3 className="mt-1.5 text-base font-semibold text-ink">
                                    {item.title}
                                </h3>
                                <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
