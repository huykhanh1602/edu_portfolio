"use client";

import { Printer } from "lucide-react";

interface PrintButtonProps {
    label?: string;
    className?: string;
    /** light = on white paper · dark = glass on dark surface · glass = on orange arch */
    variant?: "light" | "dark" | "glass";
}

export function PrintButton({
    label = "Xuất PDF",
    className = "",
    variant = "light",
}: PrintButtonProps) {
    const styles =
        variant === "dark"
            ? "border-white/15 bg-white/[0.06] text-night-ink hover:border-flame/60 hover:text-flame"
            : variant === "glass"
              ? "border-white/40 bg-white/20 text-white backdrop-blur-md hover:border-white/70 hover:bg-white/30"
              : "border-hairline bg-white text-ink hover:border-flame hover:text-flame";

    return (
        <button
            type="button"
            onClick={() => window.print()}
            className={`no-print print:hidden inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${styles} ${className}`}
        >
            <Printer
                className={`h-4 w-4 ${variant === "light" ? "text-flame" : variant === "dark" ? "text-flame" : "text-white"}`}
                strokeWidth={1.75}
            />
            <span>{label}</span>
        </button>
    );
}
