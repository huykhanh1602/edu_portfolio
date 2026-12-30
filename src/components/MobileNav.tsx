"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Home, Info, Layers, Menu, X } from "lucide-react";
import { profileInfo } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

interface MobileItem {
    href: string;
    label: string;
    icon: typeof Home;
    match: "home" | "tasks" | "summary" | "hash";
}

const ITEMS: MobileItem[] = [
    { href: "/", label: "Trang chủ", icon: Home, match: "home" },
    { href: "/#about", label: "Giới thiệu", icon: Info, match: "hash" },
    { href: "/#tasks", label: "Nhiệm vụ", icon: Layers, match: "tasks" },
    { href: "/summary", label: "Tổng kết", icon: BookOpen, match: "summary" },
];

export function MobileNav() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (item: MobileItem) => {
        switch (item.match) {
            case "home":
                return pathname === "/";
            case "tasks":
                return pathname.startsWith("/tasks");
            case "summary":
                return pathname.startsWith("/summary");
            default:
                return false;
        }
    };

    const close = () => setOpen(false);

    return (
        <div className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-3 lg:hidden print:hidden">
            <div className="glass-pill mx-auto flex max-w-xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-3">
                <Link href="/" onClick={close} className="inline-flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-flame font-mono text-xs font-bold text-white">
                        {profileInfo.initials}
                    </span>
                    <span className="text-sm font-semibold tracking-tight text-night-ink">
                        {profileInfo.shortName}
                    </span>
                </Link>

                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-label={open ? "Đóng menu" : "Mở menu"}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-night-ink transition-colors duration-150 hover:border-flame/60 hover:text-flame active:scale-[0.98]"
                >
                    {open ? (
                        <X className="h-4.5 w-4.5" strokeWidth={1.75} />
                    ) : (
                        <Menu className="h-4.5 w-4.5" strokeWidth={1.75} />
                    )}
                </button>
            </div>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.nav
                        aria-label="Menu di động"
                        data-motion=""
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="glass-pill mx-auto mt-2 max-w-xl overflow-hidden rounded-3xl"
                    >
                        <div className="space-y-1 p-3">
                            {ITEMS.map((item) => {
                                const active = isActive(item);
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={close}
                                        className="relative flex items-center gap-3 rounded-full px-3 py-2.5 text-sm"
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="active-pill-mobile"
                                                data-motion=""
                                                className="absolute inset-0 rounded-full bg-flame"
                                                transition={SPRING}
                                            />
                                        )}
                                        <Icon
                                            className={`relative z-10 h-4 w-4 ${
                                                active ? "text-white" : "text-night-muted"
                                            }`}
                                            strokeWidth={1.75}
                                        />
                                        <span
                                            className={`relative z-10 ${
                                                active
                                                    ? "font-medium text-white"
                                                    : "text-night-muted"
                                            }`}
                                        >
                                            {item.label}
                                        </span>
                                    </Link>
                                );
                            })}

                            <div className="border-t border-white/10 pt-3">
                                <PrintButton
                                    variant="dark"
                                    href="/print"
                                    className="w-full"
                                    label="Xuất PDF toàn bộ"
                                />
                            </div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </div>
    );
}
