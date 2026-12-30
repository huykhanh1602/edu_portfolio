import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getTaskById, tasks } from "@/data/tasks";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { TaskDetailContent } from "@/components/TaskDetailContent";
import { PrintButton } from "@/components/PrintButton";
import { MotionCard } from "@/components/MotionCard";

interface TaskPageProps {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return tasks.map((task) => ({ id: task.id }));
}

export async function generateMetadata({ params }: TaskPageProps): Promise<Metadata> {
    const { id } = await params;
    const task = getTaskById(id);

    if (!task) {
        return { title: "Không tìm thấy nhiệm vụ | Portfolio môn học" };
    }

    return {
        title: `${task.title} | Portfolio môn học — Vũ Huy Khánh`,
        description: task.summary,
    };
}

export default async function TaskPage({ params }: TaskPageProps) {
    const { id } = await params;
    const task = getTaskById(id);

    if (!task) {
        notFound();
    }

    const currentIndex = tasks.findIndex((item) => item.id === task.id);
    const prevTask = currentIndex > 0 ? tasks[currentIndex - 1] : null;
    const nextTask = currentIndex < tasks.length - 1 ? tasks[currentIndex + 1] : null;

    return (
        <div className="mx-auto w-full max-w-3xl space-y-5">
            {/* Breadcrumb */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-150 hover:text-accent"
                >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                    Quay lại Trang chủ
                </Link>
                <PrintButton label="In nhiệm vụ này" />
            </div>

            {/* Header */}
            <MotionCard hover={false}>
                <header className="print-card avoid-break rounded-2xl border border-hairline bg-surface p-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="print-badge rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.12em] text-accent uppercase">
                            {String(task.number).padStart(2, "0")} • {task.category}
                        </span>
                        <TaskStatusBadge status={task.status} label={task.statusLabel} />
                    </div>
                    <h1 className="mt-4 text-3xl leading-[1.15] font-bold tracking-tight text-ink md:text-5xl">
                        {task.title}
                    </h1>
                    <p className="print-muted mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted md:text-base">
                        {task.summary}
                    </p>
                </header>
            </MotionCard>

            {/* Main content */}
            <TaskDetailContent task={task} />

            {/* Prev / Next navigation */}
            <nav
                aria-label="Điều hướng giữa các nhiệm vụ"
                className="no-print grid gap-3 border-t border-hairline pt-6 sm:grid-cols-2"
            >
                {prevTask ? (
                    <Link
                        href={`/tasks/${prevTask.id}`}
                        className="flex items-center gap-3 rounded-xl border border-hairline bg-surface p-4 transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
                    >
                        <ArrowLeft className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                        <div className="min-w-0">
                            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                Nhiệm vụ trước
                            </p>
                            <p className="truncate text-sm font-semibold text-ink">
                                {prevTask.number}. {prevTask.shortTitle}
                            </p>
                        </div>
                    </Link>
                ) : (
                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl border border-hairline bg-surface p-4 transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
                    >
                        <ArrowLeft className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                        <div className="min-w-0">
                            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                Quay về
                            </p>
                            <p className="truncate text-sm font-semibold text-ink">
                                Trang chủ & Giới thiệu
                            </p>
                        </div>
                    </Link>
                )}

                {nextTask ? (
                    <Link
                        href={`/tasks/${nextTask.id}`}
                        className="flex items-center justify-end gap-3 rounded-xl border border-hairline bg-surface p-4 text-right transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
                    >
                        <div className="min-w-0">
                            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                Nhiệm vụ tiếp theo
                            </p>
                            <p className="truncate text-sm font-semibold text-ink">
                                {nextTask.number}. {nextTask.shortTitle}
                            </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                    </Link>
                ) : (
                    <Link
                        href="/summary"
                        className="flex items-center justify-end gap-3 rounded-xl border border-hairline bg-surface p-4 text-right transition-colors duration-200 hover:border-mint/50 hover:bg-surface-hover"
                    >
                        <div className="min-w-0">
                            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                Hoàn thành 6 nhiệm vụ
                            </p>
                            <p className="truncate text-sm font-semibold text-mint">
                                Đến Trang Tổng kết
                            </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-mint" strokeWidth={1.75} />
                    </Link>
                )}
            </nav>
        </div>
    );
}
