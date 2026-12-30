import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    Compass,
    FileText,
    FolderTree,
    GraduationCap,
    Search,
    Sparkles,
    Target,
} from "lucide-react";
import { learningObjectives, portfolioPurposes, profileInfo } from "@/data/portfolio";
import { tasks } from "@/data/tasks";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { PrintButton } from "@/components/PrintButton";
import { MotionCard } from "@/components/MotionCard";

function getTaskIcon(taskNumber: number) {
    switch (taskNumber) {
        case 1:
            return FolderTree;
        case 2:
            return Search;
        case 3:
            return Sparkles;
        default:
            return FileText;
    }
}

/** Tasks 3, 5, 6 belong to the AI / creative group (violet accent) */
const AI_TASKS = new Set([3, 5, 6]);

export default function HomePage() {
    const totalTasks = tasks.length;
    const readyTasks = tasks.filter((task) => task.status !== "template").length;
    const progressRatio = totalTasks === 0 ? 0 : readyTasks / totalTasks;

    const statusRows = [
        {
            label: "Đã hoàn thành",
            value: tasks.filter((task) => task.status === "completed").length,
            dot: "bg-mint",
        },
        {
            label: "Đang hoàn thiện",
            value: tasks.filter((task) => task.status === "in-progress").length,
            dot: "bg-accent",
        },
        {
            label: "Khung mẫu",
            value: tasks.filter((task) => task.status === "template").length,
            dot: "bg-hairline",
        },
    ];

    return (
        <div className="space-y-5">
            {/* Bento Hero: profile (left) + progress (right) */}
            <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
                <MotionCard className="print-card avoid-break rounded-2xl border border-hairline bg-surface p-6">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="kicker inline-flex items-center gap-1.5">
                            <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                            Portfolio môn học
                        </span>
                        <span className="print-badge rounded-md border border-hairline bg-surface-hover px-2 py-0.5 text-[11px] text-ink-muted">
                            {profileInfo.semester}
                        </span>
                    </div>

                    <h1 className="mt-4 max-w-3xl text-3xl leading-[1.15] font-bold tracking-tight text-ink md:text-5xl">
                        {profileInfo.courseName}
                    </h1>

                    <p className="print-muted mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted md:text-base">
                        {profileInfo.bio}
                    </p>

                    <dl className="mt-6 grid gap-x-6 gap-y-0 border-t border-hairline sm:grid-cols-2">
                        {[
                            { label: "Sinh viên", value: profileInfo.fullName, mono: false },
                            { label: "MSSV", value: profileInfo.studentId, mono: true },
                            { label: "Mã học phần", value: profileInfo.courseCode, mono: true },
                            { label: "Giảng viên", value: profileInfo.instructor, mono: false },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-baseline justify-between gap-3 border-b border-hairline py-3 last:border-b-0"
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

                    <p className="print-muted mt-4 text-xs text-ink-muted">
                        {profileInfo.university}
                    </p>
                </MotionCard>

                <MotionCard delay={0.05} hover={false} className="h-full">
                    <div className="print-card avoid-break flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6">
                        <p className="kicker">Tiến độ</p>

                        <div className="mt-3 flex items-baseline gap-1">
                            <span className="font-mono text-4xl leading-none font-semibold text-ink tabular-nums">
                                {readyTasks}
                            </span>
                            <span className="font-mono text-lg text-ink-muted tabular-nums">
                                /{totalTasks}
                            </span>
                            <span className="ml-1.5 text-sm text-ink-muted">Nhiệm vụ</span>
                        </div>

                        <div className="mt-4 h-1 w-full overflow-hidden rounded-md bg-hairline">
                            <div
                                className="h-full w-full origin-left rounded-md bg-accent transition-transform duration-500"
                                style={{ transform: `scaleX(${progressRatio})` }}
                            />
                        </div>

                        <dl className="mt-5 space-y-2.5 border-t border-hairline pt-4">
                            {statusRows.map((row) => (
                                <div
                                    key={row.label}
                                    className="flex items-center justify-between gap-3 text-sm"
                                >
                                    <dt className="flex items-center gap-2 text-ink-muted">
                                        <span className={`h-1.5 w-1.5 rounded-full ${row.dot}`} />
                                        {row.label}
                                    </dt>
                                    <dd className="font-mono text-ink tabular-nums">{row.value}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-auto pt-5">
                            <PrintButton className="w-full" />
                        </div>
                    </div>
                </MotionCard>
            </section>

            {/* Learning objectives & Portfolio purpose */}
            <section className="grid gap-4 md:grid-cols-2">
                <MotionCard delay={0.1} className="h-full">
                    <article className="print-card avoid-break h-full rounded-2xl border border-hairline bg-surface p-6">
                        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                            <Target className="h-5 w-5 text-accent" strokeWidth={1.75} />
                            Mục tiêu học tập
                        </h2>
                        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-muted">
                            {learningObjectives.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                    <span className="text-ink">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                </MotionCard>

                <MotionCard delay={0.15} className="h-full">
                    <article className="print-card avoid-break h-full rounded-2xl border border-hairline bg-surface p-6">
                        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                            <Compass className="h-5 w-5 text-mint" strokeWidth={1.75} />
                            Mục tiêu của Portfolio
                        </h2>
                        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-muted">
                            {portfolioPurposes.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                                    <span className="text-ink">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                </MotionCard>
            </section>

            {/* Bento grid of 6 tasks */}
            <section className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-hairline pb-4">
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">
                            Tổng quan 6 nhiệm vụ thực hành
                        </h2>
                        <p className="print-muted mt-1 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
                            Chọn từng nhiệm vụ để xem chi tiết mục tiêu, sản phẩm minh họa và nhận
                            xét phản tư.
                        </p>
                    </div>
                    <Link
                        href="/summary"
                        className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors duration-150 hover:text-ink"
                    >
                        <BookOpen className="h-4 w-4" strokeWidth={1.75} />
                        Xem trang Tổng kết
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {tasks.map((task, index) => {
                        const Icon = getTaskIcon(task.number);
                        const isAi = AI_TASKS.has(task.number);
                        return (
                            <MotionCard key={task.id} delay={index * 0.05} className="h-full">
                                <Link
                                    href={`/tasks/${task.id}`}
                                    className="print-card avoid-break group flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-accent tabular-nums">
                                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                                            {String(task.number).padStart(2, "0")}
                                        </span>
                                        <span
                                            className={`print-badge rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                                                isAi
                                                    ? "border-violet/35 bg-violet/10 text-violet"
                                                    : "border-accent/35 bg-accent/10 text-accent"
                                            }`}
                                        >
                                            {isAi ? "AI" : "Kỹ năng số"}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-base font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-accent">
                                        {task.shortTitle}
                                    </h3>

                                    <p className="print-muted mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                                        {task.summary}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3">
                                        <TaskStatusBadge
                                            status={task.status}
                                            label={task.statusLabel}
                                        />
                                        <ArrowRight
                                            className="no-print h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                                            strokeWidth={1.75}
                                        />
                                    </div>
                                </Link>
                            </MotionCard>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
