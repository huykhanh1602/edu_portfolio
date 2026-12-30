import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getTaskById, tasks } from "@/data/tasks";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { TaskDetailContent } from "@/components/TaskDetailContent";
import { PrintButton } from "@/components/PrintButton";

interface TaskPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return tasks.map((task) => ({ id: task.id }));
}

export async function generateMetadata({
  params,
}: TaskPageProps): Promise<Metadata> {
  const { id } = await params;
  const task = getTaskById(id);

  if (!task) {
    return { title: "Không tìm thấy nhiệm vụ | Digital Portfolio" };
  }

  return {
    title: `${task.title} | Digital Portfolio — Vũ Huy Khánh`,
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
  const nextTask =
    currentIndex < tasks.length - 1 ? tasks[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#7AA2F7]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Trang chủ
        </Link>
        <PrintButton label="In nhiệm vụ này" />
      </div>

      {/* Header */}
      <header className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="print-badge rounded-full border border-[#7AA2F7]/30 bg-[#7AA2F7]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#7AA2F7]">
            {task.category}
          </span>
          <TaskStatusBadge status={task.status} label={task.statusLabel} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#E4E4E7] sm:text-3xl">
          {task.title}
        </h1>
        <p className="print-muted mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {task.summary}
        </p>
      </header>

      {/* Main content */}
      <TaskDetailContent task={task} />

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Điều hướng giữa các nhiệm vụ"
        className="no-print grid gap-3 border-t border-[#27272A] pt-6 sm:grid-cols-2"
      >
        {prevTask ? (
          <Link
            href={`/tasks/${prevTask.id}`}
            className="flex items-center gap-3 rounded-xl border border-[#27272A] bg-[#111116] p-4 transition-colors hover:border-[#7AA2F7]/60 hover:bg-[#18181B]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#7AA2F7]" />
            <div className="min-w-0">
              <p className="text-xs text-[#A1A1AA]">Nhiệm vụ trước</p>
              <p className="truncate text-sm font-semibold text-[#E4E4E7]">
                {prevTask.number}. {prevTask.shortTitle}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl border border-[#27272A] bg-[#111116] p-4 transition-colors hover:border-[#7AA2F7]/60 hover:bg-[#18181B]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#7AA2F7]" />
            <div className="min-w-0">
              <p className="text-xs text-[#A1A1AA]">Quay về</p>
              <p className="truncate text-sm font-semibold text-[#E4E4E7]">
                Trang chủ & Giới thiệu
              </p>
            </div>
          </Link>
        )}

        {nextTask ? (
          <Link
            href={`/tasks/${nextTask.id}`}
            className="flex items-center justify-end gap-3 rounded-xl border border-[#27272A] bg-[#111116] p-4 text-right transition-colors hover:border-[#7AA2F7]/60 hover:bg-[#18181B]"
          >
            <div className="min-w-0">
              <p className="text-xs text-[#A1A1AA]">Nhiệm vụ tiếp theo</p>
              <p className="truncate text-sm font-semibold text-[#E4E4E7]">
                {nextTask.number}. {nextTask.shortTitle}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#7AA2F7]" />
          </Link>
        ) : (
          <Link
            href="/summary"
            className="flex items-center justify-end gap-3 rounded-xl border border-[#27272A] bg-[#111116] p-4 text-right transition-colors hover:border-[#9ECE6A]/60 hover:bg-[#18181B]"
          >
            <div className="min-w-0">
              <p className="text-xs text-[#A1A1AA]">Hoàn thành 6 nhiệm vụ</p>
              <p className="truncate text-sm font-semibold text-[#9ECE6A]">
                Đến Trang Tổng kết
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#9ECE6A]" />
          </Link>
        )}
      </nav>
    </div>
  );
}
