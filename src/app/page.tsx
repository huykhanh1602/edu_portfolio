import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FolderTree,
  GraduationCap,
  Search,
  Sparkles,
  Target,
  FileText,
  User,
} from "lucide-react";
import {
  learningObjectives,
  portfolioPurposes,
  profileInfo,
} from "@/data/portfolio";
import { tasks } from "@/data/tasks";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { PrintButton } from "@/components/PrintButton";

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

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero / Student Introduction */}
      <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#7AA2F7]/30 bg-[#7AA2F7]/10 px-3 py-1 text-xs font-medium text-[#7AA2F7]">
                <GraduationCap className="h-3.5 w-3.5" />
                {profileInfo.university}
              </span>
              <span className="print-badge inline-flex items-center rounded-full border border-[#27272A] bg-[#18181B] px-3 py-1 text-xs font-medium text-[#A1A1AA]">
                {profileInfo.semester}
              </span>
            </div>

            <div className="space-y-2">
              <p className="print-muted text-sm font-medium text-[#A1A1AA]">
                Digital Portfolio • Môn học
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-[#E4E4E7] sm:text-3xl">
                {profileInfo.courseName}
              </h1>
            </div>

            <p className="print-muted max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {profileInfo.bio}
            </p>
          </div>

          <div className="shrink-0">
            <PrintButton />
          </div>
        </div>

        {/* Student Metadata Grid */}
        <div className="mt-6 grid gap-3 border-t border-[#27272A] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-3.5">
            <p className="print-muted flex items-center gap-1.5 text-xs text-[#A1A1AA]">
              <User className="h-3.5 w-3.5 text-[#7AA2F7]" />
              Sinh viên
            </p>
            <p className="mt-1 text-sm font-semibold text-[#E4E4E7]">
              {profileInfo.fullName}
            </p>
          </div>
          <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-3.5">
            <p className="print-muted text-xs text-[#A1A1AA]">MSSV</p>
            <p className="mt-1 font-mono text-sm font-medium text-[#E4E4E7]">
              {profileInfo.studentId}
            </p>
          </div>
          <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-3.5">
            <p className="print-muted text-xs text-[#A1A1AA]">Mã học phần</p>
            <p className="mt-1 font-mono text-sm font-medium text-[#E4E4E7]">
              {profileInfo.courseCode}
            </p>
          </div>
          <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-3.5">
            <p className="print-muted text-xs text-[#A1A1AA]">Giảng viên</p>
            <p className="mt-1 text-sm font-medium text-[#E4E4E7]">
              {profileInfo.instructor}
            </p>
          </div>
        </div>
      </section>

      {/* Learning Objectives & Portfolio Purpose */}
      <section className="grid gap-6 md:grid-cols-2">
        <article className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
            <Target className="h-5 w-5 text-[#7AA2F7]" />
            Mục tiêu học tập
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
            {learningObjectives.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7AA2F7]" />
                <span className="text-[#E4E4E7]">{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
            <Compass className="h-5 w-5 text-[#9ECE6A]" />
            Mục tiêu của Portfolio
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
            {portfolioPurposes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ECE6A]" />
                <span className="text-[#E4E4E7]">{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Overview Grid of 6 Tasks */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#E4E4E7]">
              Tổng quan 6 nhiệm vụ thực hành
            </h2>
            <p className="print-muted mt-1 text-sm text-[#A1A1AA]">
              Chọn từng nhiệm vụ để xem chi tiết mục tiêu, sản phẩm minh họa và
              nhận xét phản tư.
            </p>
          </div>
          <Link
            href="/summary"
            className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-[#7AA2F7] hover:underline"
          >
            <BookOpen className="h-4 w-4" />
            Xem trang Tổng kết
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => {
            const Icon = getTaskIcon(task.number);
            return (
              <Link
                key={task.id}
                href={`/tasks/${task.id}`}
                className="print-card avoid-break group flex flex-col rounded-2xl border border-[#27272A] bg-[#111116] p-5 transition-colors hover:border-[#7AA2F7]/60 hover:bg-[#18181B]"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272A] bg-[#18181B] text-[#7AA2F7] transition-colors group-hover:border-[#7AA2F7]/40">
                    <Icon className="h-5 w-5" />
                  </div>
                  <TaskStatusBadge
                    status={task.status}
                    label={task.statusLabel}
                  />
                </div>

                <p className="print-muted font-mono text-xs font-medium text-[#7AA2F7]">
                  NHIỆM VỤ 0{task.number}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#E4E4E7] group-hover:text-[#7AA2F7]">
                  {task.shortTitle}
                </h3>
                <p className="print-muted mt-2 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
                  {task.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {task.deliverables.map((item) => (
                    <span
                      key={item}
                      className="print-badge rounded-md border border-[#27272A] bg-[#09090B] px-2 py-0.5 text-[11px] text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="no-print mt-4 flex items-center gap-1.5 border-t border-[#27272A] pt-3 text-xs font-medium text-[#7AA2F7]">
                  <span>Xem chi tiết</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
