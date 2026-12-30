"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
    value: string;
    label?: string;
    className?: string;
}

export function CopyButton({ value, label = "Sao chép", className = "" }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = window.setTimeout(() => setCopied(false), 1600);
        return () => window.clearTimeout(timer);
    }, [copied]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={label}
            title={label}
            className={`no-print print:hidden inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-hairline bg-surface-hover text-ink-muted transition-colors duration-150 hover:border-accent/50 hover:text-accent active:scale-[0.98] ${className}`}
        >
            {copied ? (
                <Check className="h-3.5 w-3.5 text-mint" strokeWidth={1.75} />
            ) : (
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
        </button>
    );
}
