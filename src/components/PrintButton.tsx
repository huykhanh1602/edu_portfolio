"use client";

import { Printer } from "lucide-react";

interface PrintButtonProps {
    label?: string;
    className?: string;
}

export function PrintButton({ label = "Xuất PDF (Ctrl + P)", className = "" }: PrintButtonProps) {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className={`no-print print:hidden inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-hover px-3.5 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent/50 hover:text-accent active:scale-[0.98] ${className}`}
        >
            <Printer className="h-4 w-4 text-accent" strokeWidth={1.75} />
            <span>{label}</span>
        </button>
    );
}
