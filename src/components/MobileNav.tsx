"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  Home,
  Menu,
  X,
  FolderTree,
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

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#27272A] bg-[#111116]/95 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7AA2F7]/30 bg-[#7AA2F7]/10 text-[#7AA2F7]">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#E4E4E7]">
              {profileInfo.fullName}
            </p>
            <p className="truncate text-[11px] text-[#A1A1AA]">
              Digital Portfolio • UET
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#18181B] text-[#E4E4E7] hover:border-[#7AA2F7]/60"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#27272A] bg-[#111116] px-4 py-4">
          <nav aria-label="Menu di động" className="space-y-4">
            <div className="space-y-1">
              <Link
                href="/"
                onClick={closeMenu}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
                  isActive("/")
                    ? "bg-[#7AA2F7]/15 font-medium text-[#7AA2F7]"
                    : "text-[#A1A1AA] hover:bg-[#18181B] hover:text-[#E4E4E7]"
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Trang chủ & Giới thiệu</span>
              </Link>
              <Link
                href="/summary"
                onClick={closeMenu}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
                  isActive("/summary")
                    ? "bg-[#7AA2F7]/15 font-medium text-[#7AA2F7]"
                    : "text-[#A1A1AA] hover:bg-[#18181B] hover:text-[#E4E4E7]"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Trang Tổng kết</span>
              </Link>
            </div>

            <div className="space-y-1 border-t border-[#27272A] pt-3">
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                6 Nhiệm vụ
              </p>
              {tasks.map((task) => {
                const href = `/tasks/${task.id}`;
                const Icon = getTaskIcon(task.number);
                return (
                  <Link
                    key={task.id}
                    href={href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm ${
                      isActive(href)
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
                    />
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-[#27272A] pt-3">
              <PrintButton className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
