"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    BookOpen,
    FileText,
    FolderTree,
    GraduationCap,
    Home,
    Search,
    Sparkles,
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

const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

export function Sidebar() {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const itemClass = (active: boolean) =>
        `relative flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors duration-150 ${
            active ? "font-medium text-accent" : "text-ink-muted hover:text-ink"
        }`;

    const highlight = (active: boolean, layoutId: string) =>
        active ? (
            <motion.span
                layoutId={layoutId}
                data-motion=""
                className="absolute inset-0 rounded-xl border border-accent/50 bg-accent/10"
                transition={SPRING}
            />
        ) : null;

    return (
        <aside className="no-print print:hidden fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-hairline bg-surface lg:flex">
            {/* Brand / Course Info */}
            <div className="border-b border-hairline px-5 py-5">
                <Link href="/" className="group flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                        <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                            {profileInfo.fullName}
                        </p>
                        <p className="truncate font-mono text-[11px] text-ink-muted">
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
                    <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                        Tổng quan
                    </p>
                    <Link href="/" className={itemClass(isActive("/"))}>
                        {highlight(isActive("/"), "active-nav-sidebar")}
                        <span className="relative z-10 flex items-center gap-2.5">
                            <Home className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                            <span>Trang chủ & Giới thiệu</span>
                        </span>
                    </Link>
                </div>

                <div className="space-y-1">
                    <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                        6 Nhiệm vụ thực hành
                    </p>
                    {tasks.map((task) => {
                        const href = `/tasks/${task.id}`;
                        const active = isActive(href);
                        const Icon = getTaskIcon(task.number);
                        return (
                            <Link key={task.id} href={href} className={itemClass(active)}>
                                {highlight(active, "active-nav-sidebar")}
                                <span className="relative z-10 flex min-w-0 items-center gap-2.5">
                                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                                    <span className="truncate">
                                        {task.number}. {task.shortTitle}
                                    </span>
                                </span>
                                <span
                                    className={`relative z-10 h-2 w-2 shrink-0 rounded-full ${
                                        task.status === "template" ? "bg-hairline" : "bg-mint"
                                    }`}
                                    title={task.statusLabel}
                                />
                            </Link>
                        );
                    })}
                </div>

                <div className="space-y-1">
                    <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                        Đánh giá
                    </p>
                    <Link href="/summary" className={itemClass(isActive("/summary"))}>
                        {highlight(isActive("/summary"), "active-nav-sidebar")}
                        <span className="relative z-10 flex items-center gap-2.5">
                            <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                            <span>Trang Tổng kết</span>
                        </span>
                    </Link>
                </div>
            </nav>

            {/* Print / Footer */}
            <div className="space-y-3 border-t border-hairline px-4 py-4">
                <PrintButton className="w-full" />
                <p className="text-center font-mono text-[11px] text-ink-muted">
                    {profileInfo.semester}
                </p>
            </div>
        </aside>
    );
}
