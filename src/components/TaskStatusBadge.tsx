import { CheckCircle2, Clock, FileCode2 } from "lucide-react";
import type { TaskStatus } from "@/data/tasks";

interface TaskStatusBadgeProps {
    status: TaskStatus;
    label: string;
}

const BASE =
    "print-badge inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium";

export function TaskStatusBadge({ status, label }: TaskStatusBadgeProps) {
    if (status === "completed") {
        return (
            <span className={`${BASE} border-mint/30 bg-mint/10 text-mint`}>
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                {label}
            </span>
        );
    }

    if (status === "in-progress") {
        return (
            <span className={`${BASE} border-accent/30 bg-accent/10 text-accent`}>
                <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                {label}
            </span>
        );
    }

    return (
        <span className={`${BASE} border-hairline bg-surface-hover text-ink-muted`}>
            <FileCode2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            {label}
        </span>
    );
}
