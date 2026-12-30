"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { profileInfo } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";
import { SectionLink } from "@/components/SectionLink";
import { useSectionNav } from "@/hooks/useSectionNav";
import type { SectionId } from "@/lib/section-nav";

/** Spring hơi "nặng" để pill trượt êm, không nảy hay lệch layout */
const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;

interface NavItem {
    id: SectionId;
    label: string;
}

const LEFT_ITEMS: NavItem[] = [
    { id: "trang-chu", label: "Trang chủ" },
    { id: "thong-tin", label: "Thông tin" },
];

const RIGHT_ITEMS: NavItem[] = [
    { id: "nhiem-vu", label: "Nhiệm vụ" },
    { id: "tong-ket", label: "Tổng kết" },
];

export function FloatingNav() {
    const { activeId, isHome, goToSection } = useSectionNav();

    const renderItem = (item: NavItem) => {
        const active = activeId === item.id;
        return (
            <Link
                key={item.id}
                href={`/#${item.id}`}
                aria-current={active ? "location" : undefined}
                onClick={(event) => {
                    if (!isHome) return;
                    event.preventDefault();
                    goToSection(item.id);
                }}
                className="relative shrink-0 rounded-full px-3.5 py-2 text-sm whitespace-nowrap transition-colors duration-150"
            >
                {active && (
                    <motion.span
                        layoutId="desktop-nav-pill"
                        data-motion=""
                        className="absolute inset-0 rounded-full bg-flame shadow-[0_6px_18px_-6px_rgba(253,133,58,0.6)] ring-1 ring-white/25 ring-inset"
                        transition={SPRING}
                    />
                )}
                {/* Font-weight giữ cố định để bề rộng nút không đổi → không jitter */}
                <span
                    className={`relative z-10 font-medium whitespace-nowrap transition-colors duration-150 ${
                        active ? "text-white" : "text-night-muted hover:text-night-ink"
                    }`}
                >
                    {item.label}
                </span>
            </Link>
        );
    };

    return (
        <nav
            aria-label="Điều hướng chính"
            className="glass-pill grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full px-3 py-2 whitespace-nowrap"
        >
            {/* Left cluster */}
            <div className="flex items-center gap-1 justify-self-start">
                {LEFT_ITEMS.map(renderItem)}
            </div>

            {/* Center logo — bấm để cuộn về #trang-chu */}
            <SectionLink
                id="trang-chu"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full px-2 py-1"
            >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-flame font-mono text-xs font-bold tracking-tight text-white shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)] ring-1 ring-white/25 ring-inset transition-colors duration-150 group-hover:bg-flame-strong">
                    {profileInfo.initials}
                </span>
                <span className="text-sm font-semibold tracking-tight whitespace-nowrap text-night-ink">
                    {profileInfo.shortName}
                </span>
            </SectionLink>

            {/* Right cluster */}
            <div className="flex items-center gap-1 justify-self-end">
                {RIGHT_ITEMS.map(renderItem)}
                <PrintButton variant="dark" href="/print" label="In" className="ml-1 shrink-0" />
            </div>
        </nav>
    );
}
