import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { interests, learningObjectives, portfolioPurposes, profileInfo } from "@/data/portfolio";
import { tasks } from "@/data/tasks";
import { PrintButton } from "@/components/PrintButton";
import { TaskDetailContent } from "@/components/TaskDetailContent";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { SummarySections } from "@/components/SummarySections";

export const metadata: Metadata = {
    title: `Bản in trọn bộ | ${profileInfo.siteTitle}`,
    description:
        "Bản in liên tục toàn bộ Portfolio: giới thiệu, 6 nhiệm vụ thực hành và trang Tổng kết — xuất 1 file PDF duy nhất (A4).",
};

const COVER_META: { label: string; value: string; mono?: boolean }[] = [
    { label: "Sinh viên", value: profileInfo.fullName },
    { label: "MSSV", value: profileInfo.studentId, mono: true },
    { label: "Ngành học", value: profileInfo.major },
    { label: "Khoa / Viện", value: profileInfo.faculty },
    { label: "Trường", value: profileInfo.university },
    { label: "Lớp học phần", value: profileInfo.classSection },
    { label: "Mã học phần", value: profileInfo.courseCode, mono: true },
    { label: "Học kỳ", value: profileInfo.semester },
    { label: "Giảng viên", value: profileInfo.instructor },
    { label: "Email", value: profileInfo.email, mono: true },
];

export default function PrintPage() {
    return (
        <div className="min-h-screen bg-paper pt-24 pb-16 md:pt-28">
            {/* Banner (screen only) */}
            <div className="no-print print:hidden mx-auto mb-8 max-w-4xl px-4 sm:px-6">
                <div className="glass-pill flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2.5">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm text-night-muted transition-colors duration-150 hover:text-flame"
                    >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                        Quay lại trang chủ
                    </Link>
                    <p className="hidden font-mono text-[11px] tracking-[0.08em] text-night-muted uppercase md:block">
                        Trọn bộ 6 nhiệm vụ + Tổng kết · 1 file PDF · A4
                    </p>
                    <PrintButton label="Xuất PDF / In (A4)" variant="dark" />
                </div>
            </div>

            <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
                {/* ---------- COVER ---------- */}
                <section className="print-card avoid-break rounded-3xl border border-hairline bg-white p-8 md:p-10">
                    <p className="kicker">Portfolio môn học</p>
                    <h1 className="mt-3 max-w-3xl text-3xl leading-[1.15] font-bold tracking-tight text-ink md:text-4xl">
                        {profileInfo.courseName}
                    </h1>
                    <p className="print-muted mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
                        {profileInfo.bio}
                    </p>

                    <dl className="mt-6 grid gap-x-8 gap-y-0 border-t border-hairline sm:grid-cols-2">
                        {COVER_META.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-baseline justify-between gap-3 border-b border-hairline py-2.5"
                            >
                                <dt className="print-muted shrink-0 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                    {item.label}
                                </dt>
                                <dd
                                    className={`text-right text-sm font-medium text-ink ${
                                        item.mono ? "font-mono tabular-nums" : ""
                                    }`}
                                >
                                    {item.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        <div>
                            <h2 className="kicker">Mục tiêu học tập</h2>
                            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                                {learningObjectives.map((item, index) => (
                                    <li key={index} className="flex items-start gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                                        <span className="print-muted text-ink-muted">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="kicker">Mục tiêu của Portfolio</h2>
                            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                                {portfolioPurposes.map((item, index) => (
                                    <li key={index} className="flex items-start gap-2.5">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                                        <span className="print-muted text-ink-muted">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <p className="print-muted mt-6 border-t border-hairline pt-4 text-xs text-ink-muted">
                        Sở thích & mối quan tâm: {interests.join(" · ")}
                    </p>
                </section>

                {/* ---------- TABLE OF CONTENTS ---------- */}
                <section className="print-card avoid-break rounded-3xl border border-hairline bg-paper-soft p-6 md:p-8">
                    <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                        <FileText className="h-5 w-5 text-flame" strokeWidth={1.75} />
                        Mục lục
                    </h2>

                    <ol className="mt-4 divide-y divide-hairline">
                        {tasks.map((task) => (
                            <li key={task.id} className="flex items-start gap-3 py-3">
                                <span className="font-mono text-xs tracking-[0.12em] text-flame tabular-nums">
                                    {String(task.number).padStart(2, "0")}
                                </span>
                                <span className="flex-1">
                                    <span className="block text-sm font-semibold text-ink">
                                        {task.title}
                                    </span>
                                    <span className="print-muted block text-xs text-ink-muted">
                                        {task.category}
                                    </span>
                                </span>
                                <TaskStatusBadge status={task.status} label={task.statusLabel} />
                            </li>
                        ))}
                        <li className="flex items-start gap-3 py-3">
                            <span className="font-mono text-xs tracking-[0.12em] text-flame tabular-nums">
                                07
                            </span>
                            <span className="flex-1">
                                <span className="block text-sm font-semibold text-ink">
                                    Tổng kết học phần
                                </span>
                                <span className="print-muted block text-xs text-ink-muted">
                                    Kỹ năng đạt được · Tự đánh giá · Định hướng phát triển
                                </span>
                            </span>
                        </li>
                    </ol>
                </section>

                {/* ---------- TASKS 1 → 6 (mỗi bài bắt đầu trang mới khi in) ---------- */}
                {tasks.map((task) => (
                    <section key={task.id} className="page-break">
                        <header className="print-card avoid-break mb-5 border-b border-hairline pb-5">
                            <p className="kicker">
                                {String(task.number).padStart(2, "0")} • {task.category}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                                <h2 className="text-2xl leading-tight font-bold tracking-tight text-ink md:text-3xl">
                                    {task.title}
                                </h2>
                                <TaskStatusBadge status={task.status} label={task.statusLabel} />
                            </div>
                            <p className="print-muted mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
                                {task.summary}
                            </p>
                        </header>

                        <TaskDetailContent task={task} />
                    </section>
                ))}

                {/* ---------- SUMMARY ---------- */}
                <section className="page-break">
                    <header className="print-card avoid-break mb-5 border-b border-hairline pb-5">
                        <p className="kicker">07 • Tổng kết học phần</p>
                        <h2 className="mt-2 text-2xl leading-tight font-bold tracking-tight text-ink md:text-3xl">
                            Đúc kết kỹ năng & Định hướng phát triển
                        </h2>
                        <p className="print-muted mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
                            Tổng hợp năng lực cốt lõi đã tích lũy qua môn{" "}
                            <strong className="font-semibold text-ink">
                                {profileInfo.courseName}
                            </strong>{" "}
                            tại {profileInfo.university}.
                        </p>
                    </header>

                    <SummarySections />
                </section>
            </div>
        </div>
    );
}
