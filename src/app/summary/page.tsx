import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Rocket,
} from "lucide-react";
import {
  futureDirections,
  profileInfo,
  selfAssessmentRows,
  summarySkills,
} from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Tổng kết | Digital Portfolio — Vũ Huy Khánh",
  description:
    "Đúc kết kỹ năng đạt được, tự đánh giá quá trình học tập và định hướng ứng dụng AI trong tương lai.",
};

export default function SummaryPage() {
  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#7AA2F7]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Trang chủ
        </Link>
        <PrintButton label="Xuất PDF trang Tổng kết" />
      </div>

      {/* Header */}
      <header className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6 sm:p-8">
        <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-3 py-0.5 text-xs font-medium text-[#9ECE6A]">
          <Award className="h-3.5 w-3.5" />
          Tổng kết học phần
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#E4E4E7] sm:text-3xl">
          Đúc kết kỹ năng & Định hướng phát triển
        </h1>
        <p className="print-muted mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Tổng hợp những năng lực cốt lõi đã tích lũy qua môn{" "}
          <strong className="text-[#E4E4E7]">{profileInfo.courseName}</strong>{" "}
          tại {profileInfo.university}, kèm bảng tự đánh giá và kế hoạch ứng
          dụng Trí tuệ nhân tạo trong học tập và công việc tương lai.
        </p>
      </header>

      {/* Skills Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-[#E4E4E7]">
          1. Kỹ năng đạt được
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {summarySkills.map((skill) => (
            <article
              key={skill.title}
              className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-5"
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-[#E4E4E7]">
                  {skill.title}
                </h3>
                <span className="print-badge shrink-0 rounded-full border border-[#7AA2F7]/30 bg-[#7AA2F7]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#7AA2F7]">
                  {skill.level}
                </span>
              </div>
              <p className="print-muted text-sm leading-relaxed text-[#A1A1AA]">
                {skill.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Self-assessment Table */}
      <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
          <ClipboardCheck className="h-5 w-5 text-[#9ECE6A]" />
          2. Tự đánh giá theo tiêu chí Rubric
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#27272A] text-xs tracking-wider text-[#A1A1AA] uppercase">
                <th className="py-2.5 pr-4 font-semibold">Tiêu chí</th>
                <th className="px-4 py-2.5 font-semibold">Mục tiêu Mức 4</th>
                <th className="px-4 py-2.5 font-semibold">Trạng thái</th>
                <th className="py-2.5 pl-4 font-semibold">Minh chứng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]">
              {selfAssessmentRows.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-3 pr-4 align-top font-medium text-[#E4E4E7]">
                    {row.criterion}
                  </td>
                  <td className="print-muted px-4 py-3 align-top text-[#A1A1AA]">
                    {row.target}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span className="print-badge inline-flex items-center gap-1 rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-2.5 py-0.5 text-xs font-medium text-[#9ECE6A]">
                      <CheckCircle2 className="h-3 w-3" />
                      {row.currentStatus}
                    </span>
                  </td>
                  <td className="print-muted py-3 pl-4 align-top text-[#A1A1AA]">
                    {row.evidence}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#E4E4E7]">
          <Rocket className="h-5 w-5 text-[#7AA2F7]" />
          3. Định hướng ứng dụng AI & công nghệ số
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {futureDirections.map((item) => (
            <article
              key={item.horizon}
              className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-5"
            >
              <p className="print-accent font-mono text-xs font-medium text-[#7AA2F7]">
                {item.horizon}
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-[#E4E4E7]">
                {item.title}
              </h3>
              <p className="print-muted mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
