"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FolderTree,
  GraduationCap,
  Home,
  Search,
  Sparkles,
  FileText,
} from "lucide-react";
import { profileInfo } from "@/data/portfolio";
import { tasks } from "@/data/tasks";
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

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-[#27272A] bg-[#111116] lg:flex">
      {/* Brand / Course Info */}
      <div className="border-b border-[#27272A] px-5 py-5">
        <Link href="/" className="group flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7AA2F7]/30 bg-[#7AA2F7]/10 text-[#7AA2F7]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#E4E4E7] group-hover:text-[#7AA2F7]">
              {profileInfo.fullName}
            </p>
            <p className="truncate text-xs text-[#A1A1AA]">
              Digital Portfolio • UET - VNU
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Điều hướng chính"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
      >
        <div className="space-y-1">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
            Tổng quan
          </p>
          <Link
            href="/"
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive("/")
                ? "bg-[#7AA2F7]/15 font-medium text-[#7AA2F7]"
                : "text-[#A1A1AA] hover:bg-[#18181B] hover:text-[#E4E4E7]"
            }`}
          >
            <Home className="h-4 w-4 shrink-0" />
            <span>Trang chủ & Giới thiệu</span>
          </Link>
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
            6 Nhiệm vụ thực hành
          </p>
          {tasks.map((task) => {
            const href = `/tasks/${task.id}`;
            const active = isActive(href);
            const Icon = getTaskIcon(task.number);
            return (
              <Link
                key={task.id}
                href={href}
                className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-[#7AA2F7]/15 font-medium text-[#7AA2F7]"
                    : "text-[#A1A1AA] hover:bg-[#18181B] hover:text-[#E4E4E7]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {task.number}. {task.shortTitle}
                  </span>
                </span>
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    task.status === "template"
                      ? "bg-[#27272A]"
                      : "bg-[#9ECE6A]"
                  }`}
                  title={task.statusLabel}
                />
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
            Đánh giá
          </p>
          <Link
            href="/summary"
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive("/summary")
                ? "bg-[#7AA2F7]/15 font-medium text-[#7AA2F7]"
                : "text-[#A1A1AA] hover:bg-[#18181B] hover:text-[#E4E4E7]"
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>Trang Tổng kết</span>
          </Link>
        </div>
      </nav>

      {/* Print / Footer */}
      <div className="space-y-3 border-t border-[#27272A] px-4 py-4">
        <PrintButton className="w-full" />
        <p className="text-center text-[11px] text-[#A1A1AA]">
          {profileInfo.semester}
        </p>
      </div>
    </aside>
  );
}
