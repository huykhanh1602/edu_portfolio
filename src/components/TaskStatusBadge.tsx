import { CheckCircle2, Clock, FileCode2 } from "lucide-react";
import type { TaskStatus } from "@/data/tasks";

interface TaskStatusBadgeProps {
    status: TaskStatus;
    label: string;
}

const BASE =
    "print-badge inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em]";

export function TaskStatusBadge({ status, label }: TaskStatusBadgeProps) {
    if (status === "completed") {
        return (
            <span className={`${BASE} border-[#22C55E]/30 bg-[#22C55E]/10 text-[#4ADE80]`}>
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                {label}
            </span>
        );
    }

    if (status === "in-progress") {
        return (
            <span className={`${BASE} border-flame/40 bg-flame/15 text-arch-soft`}>
                <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                {label}
            </span>
        );
    }

    return (
        <span className={`${BASE} border-white/15 bg-white/[0.06] text-night-muted`}>
            <FileCode2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            {label}
        </span>
    );
}
