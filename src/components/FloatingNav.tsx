"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { profileInfo } from "@/data/portfolio";
import { PrintButton } from "@/components/PrintButton";

const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

interface NavItem {
    href: string;
    label: string;
    match: "home" | "tasks" | "summary" | "hash";
}

const LEFT_ITEMS: NavItem[] = [
    { href: "/", label: "Trang chủ", match: "home" },
    { href: "/#about", label: "Giới thiệu", match: "hash" },
];

const RIGHT_ITEMS: NavItem[] = [
    { href: "/#tasks", label: "Nhiệm vụ", match: "tasks" },
    { href: "/summary", label: "Tổng kết", match: "summary" },
];

export function FloatingNav() {
    const pathname = usePathname();

    const isActive = (item: NavItem) => {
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

    const renderItem = (item: NavItem) => {
        const active = isActive(item);
        return (
            <Link
                key={item.href}
                href={item.href}
                className="relative rounded-full px-3.5 py-2 text-sm transition-colors duration-150"
            >
                {active && (
                    <motion.span
                        layoutId="active-pill"
                        data-motion=""
                        className="absolute inset-0 rounded-full bg-flame"
                        transition={SPRING}
                    />
                )}
                <span
                    className={`relative z-10 whitespace-nowrap ${
                        active ? "font-medium text-white" : "text-night-muted hover:text-night-ink"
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
            className="glass-pill grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full px-3 py-2"
        >
            {/* Left cluster */}
            <div className="flex items-center gap-1 justify-self-start">
                {LEFT_ITEMS.map(renderItem)}
            </div>

            {/* Center logo */}
            <Link href="/" className="group inline-flex items-center gap-2 rounded-full px-2 py-1">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-flame font-mono text-xs font-bold tracking-tight text-white transition-colors duration-150 group-hover:bg-flame-strong">
                    {profileInfo.initials}
                </span>
                <span className="text-sm font-semibold tracking-tight text-night-ink">
                    {profileInfo.shortName}
                </span>
            </Link>

            {/* Right cluster */}
            <div className="flex items-center gap-1 justify-self-end">
                {RIGHT_ITEMS.map(renderItem)}
                <PrintButton variant="dark" href="/print" label="In" className="ml-1 px-3.5" />
            </div>
        </nav>
    );
}
