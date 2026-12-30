"use client";

import { Printer } from "lucide-react";

interface PrintButtonProps {
  label?: string;
  className?: string;
}

export function PrintButton({
  label = "Xuất PDF (Ctrl + P)",
  className = "",
}: PrintButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`no-print inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-3.5 py-2 text-sm font-medium text-[#E4E4E7] transition-colors hover:border-[#7AA2F7]/60 hover:text-[#7AA2F7] ${className}`}
    >
      <Printer className="h-4 w-4 text-[#7AA2F7]" />
      <span>{label}</span>
    </button>
  );
}
