"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
    BookOpen,
    FileText,
    FolderTree,
    GraduationCap,
    Home,
    Menu,
    Search,
    Sparkles,
    X,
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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

export function MobileNav() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const closeMenu = () => setOpen(false);

    const itemClass = (active: boolean) =>
        `relative flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors duration-150 ${
            active ? "font-medium text-accent" : "text-ink-muted hover:text-ink"
        }`;

    const highlight = (active: boolean) =>
        active ? (
            <motion.span
                layoutId="active-nav-mobile"
                data-motion=""
                className="absolute inset-0 rounded-xl border border-accent/50 bg-accent/10"
                transition={SPRING}
            />
        ) : null;

    return (
        <header className="no-print print:hidden sticky top-0 z-40 border-b border-hairline bg-surface/95 lg:hidden">
            <div className="flex items-center justify-between px-4 py-3">
                <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                        <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                            {profileInfo.fullName}
                        </p>
                        <p className="truncate font-mono text-[11px] text-ink-muted">
                            Digital Portfolio • UET
                        </p>
                    </div>
                </Link>

                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-label={open ? "Đóng menu" : "Mở menu"}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-surface-hover text-ink transition-colors duration-150 hover:border-accent/50 hover:text-accent active:scale-[0.98]"
                >
                    {open ? (
                        <X className="h-5 w-5" strokeWidth={1.75} />
                    ) : (
                        <Menu className="h-5 w-5" strokeWidth={1.75} />
                    )}
                </button>
            </div>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        data-motion=""
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden border-t border-hairline bg-surface"
                    >
                        <nav aria-label="Menu di động" className="space-y-4 px-4 py-4">
                            <div className="space-y-1">
                                <Link
                                    href="/"
                                    onClick={closeMenu}
                                    className={itemClass(isActive("/"))}
                                >
                                    {highlight(isActive("/"))}
                                    <span className="relative z-10 flex items-center gap-2.5">
                                        <Home className="h-4 w-4" strokeWidth={1.75} />
                                        <span>Trang chủ & Giới thiệu</span>
                                    </span>
                                </Link>
                                <Link
                                    href="/summary"
                                    onClick={closeMenu}
                                    className={itemClass(isActive("/summary"))}
                                >
                                    {highlight(isActive("/summary"))}
                                    <span className="relative z-10 flex items-center gap-2.5">
                                        <BookOpen className="h-4 w-4" strokeWidth={1.75} />
                                        <span>Trang Tổng kết</span>
                                    </span>
                                </Link>
                            </div>

                            <div className="space-y-1 border-t border-hairline pt-3">
                                <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                    6 Nhiệm vụ
                                </p>
                                {tasks.map((task) => {
                                    const href = `/tasks/${task.id}`;
                                    const active = isActive(href);
                                    const Icon = getTaskIcon(task.number);
                                    return (
                                        <Link
                                            key={task.id}
                                            href={href}
                                            onClick={closeMenu}
                                            className={itemClass(active)}
                                        >
                                            {highlight(active)}
                                            <span className="relative z-10 flex min-w-0 items-center gap-2.5">
                                                <Icon
                                                    className="h-4 w-4 shrink-0"
                                                    strokeWidth={1.75}
                                                />
                                                <span className="truncate">
                                                    {task.number}. {task.shortTitle}
                                                </span>
                                            </span>
                                            <span
                                                className={`relative z-10 h-2 w-2 shrink-0 rounded-full ${
                                                    task.status === "template"
                                                        ? "bg-hairline"
                                                        : "bg-mint"
                                                }`}
                                            />
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="border-t border-hairline pt-3">
                                <PrintButton className="w-full" />
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
