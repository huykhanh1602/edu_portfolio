"use client";

import Link from "next/link";
import { Printer } from "lucide-react";

interface PrintButtonProps {
    label?: string;
    className?: string;
    /**
     * light = trên nền giấy trắng
     * dark  = kính trên nền tối
     * glass = kính trên vòm cam
     * bare  = không viền/nền, dùng bên trong thanh capsule kính
     */
    variant?: "light" | "dark" | "glass" | "bare";
    /** Nếu truyền href, nút sẽ điều hướng (vd. /print) thay vì gọi window.print() */
    href?: string;
}

export function PrintButton({
    label = "Xuất PDF",
    className = "",
    variant = "light",
    href,
}: PrintButtonProps) {
    const styles =
        variant === "dark"
            ? "border-white/15 bg-white/[0.06] text-night-ink hover:border-flame/60 hover:text-flame"
            : variant === "glass"
              ? "border-white/40 bg-white/20 text-white shadow-[0_8px_22px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md hover:border-white/70 hover:bg-white/30"
              : variant === "bare"
                ? "border-transparent bg-transparent text-white hover:bg-white/15"
                : "border-edge bg-white/80 text-ink shadow-sm hover:border-flame hover:bg-white hover:text-flame";

    const iconColor = variant === "glass" || variant === "bare" ? "text-white" : "text-flame";

    const classes = `no-print print:hidden inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${styles} ${className}`;

    const content = (
        <>
            <Printer className={`h-4 w-4 ${iconColor}`} strokeWidth={1.75} />
            <span>{label}</span>
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button type="button" onClick={() => window.print()} className={classes}>
            {content}
        </button>
    );
}
