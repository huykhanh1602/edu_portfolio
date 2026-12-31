import { CheckCircle2, ClipboardCheck, Rocket } from "lucide-react";
import { futureDirections, selfAssessmentRows, summarySkills } from "@/data/portfolio";

const CARD = "print-card avoid-break rounded-lg border border-hairline bg-white p-6";
const H2 = "flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl";

interface SummarySectionsProps {
    /**
     * Ẩn khối "Định hướng ứng dụng AI" khi trang chủ đã trình bày
     * nội dung này ở mục Thông tin (tránh lặp nội dung trên cùng một trang).
     */
    showRoadmap?: boolean;
    /** Bố cục rộng (trang chủ — container max-w-6xl): lưới kỹ năng 4 cột */
    wide?: boolean;
}

/** Ba khối nội dung Tổng kết — dùng chung cho /summary, /print và trang chủ */
export function SummarySections({ showRoadmap = true, wide = false }: SummarySectionsProps) {
    return (
        <div className={wide ? "space-y-8" : "space-y-6"}>
            {/* Skills */}
            <section className="space-y-4">
                <h2 className={H2}>1. Kỹ năng đạt được</h2>
                <div
                    className={
                        wide
                            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                            : "grid gap-4 sm:grid-cols-2"
                    }
                >
                    {summarySkills.map((skill, index) => (
                        <article
                            key={skill.title}
                            className={`print-card avoid-break relative overflow-hidden rounded-lg border border-hairline p-5 ${
                                index % 2 === 0 ? "bg-white" : "bg-paper-soft"
                            }`}
                        >
                            {/* Số thứ tự mono lớn mờ — nhịp editorial cho 4 thẻ */}
                            <span
                                aria-hidden
                                className="pointer-events-none print:hidden absolute -top-3 right-2 font-mono text-6xl leading-none font-bold text-ink/[0.06] tabular-nums select-none"
                            >
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            {/* Badge trạng thái luôn nằm trên tiêu đề, không chen ngang */}
                            <span className="print-badge relative inline-flex w-fit items-center rounded-sm border border-flame/30 bg-flame/10 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-flame">
                                {skill.level}
                            </span>
                            <h3 className="relative mt-3 text-base leading-snug font-semibold text-ink">
                                {skill.title}
                            </h3>
                            <p className="print-muted relative mt-2 text-[15px] leading-relaxed text-ink-muted">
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
                                            <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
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
            {showRoadmap && (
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
            )}
        </div>
    );
}
