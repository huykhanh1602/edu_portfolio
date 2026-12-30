"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Home, Info, Layers, Menu, X } from "lucide-react";
import { profileInfo } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";
import { SectionLink } from "@/components/SectionLink";
import { useSectionNav } from "@/hooks/useSectionNav";
import type { SectionId } from "@/lib/section-nav";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;

interface MobileItem {
    id: SectionId;
    label: string;
    icon: typeof Home;
}

const ITEMS: MobileItem[] = [
    { id: "trang-chu", label: "Trang chủ", icon: Home },
    { id: "thong-tin", label: "Thông tin", icon: Info },
    { id: "nhiem-vu", label: "Nhiệm vụ", icon: Layers },
    { id: "tong-ket", label: "Tổng kết", icon: BookOpen },
];

export function MobileNav() {
    const [open, setOpen] = useState(false);
    const { activeId, isHome, goToSection } = useSectionNav();

    const close = () => setOpen(false);

    return (
        <div className="no-print fixed inset-x-0 top-4 z-50 px-4 lg:hidden print:hidden">
            <div className="glass-pill mx-auto flex max-w-xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-3">
                <SectionLink
                    id="trang-chu"
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-flame font-mono text-xs font-bold text-white">
                        {profileInfo.initials}
                    </span>
                    <span className="text-sm font-semibold tracking-tight text-night-ink">
                        {profileInfo.shortName}
                    </span>
                </SectionLink>

                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-label={open ? "Đóng menu" : "Mở menu"}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-night-ink transition-colors duration-150 hover:border-flame/60 hover:text-flame active:scale-[0.98]"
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
                                const active = activeId === item.id;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.id}
                                        href={`/#${item.id}`}
                                        aria-current={active ? "location" : undefined}
                                        onClick={(event) => {
                                            close();
                                            if (!isHome) return;
                                            event.preventDefault();
                                            goToSection(item.id);
                                        }}
                                        className="relative flex items-center gap-3 rounded-full px-3 py-2.5 text-sm whitespace-nowrap"
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="mobile-nav-pill"
                                                data-motion=""
                                                className="absolute inset-0 rounded-full bg-flame"
                                                transition={SPRING}
                                            />
                                        )}
                                        <Icon
                                            className={`relative z-10 h-4 w-4 shrink-0 transition-colors duration-150 ${
                                                active ? "text-white" : "text-night-muted"
                                            }`}
                                            strokeWidth={1.75}
                                        />
                                        <span
                                            className={`relative z-10 font-medium transition-colors duration-150 ${
                                                active ? "text-white" : "text-night-muted"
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
