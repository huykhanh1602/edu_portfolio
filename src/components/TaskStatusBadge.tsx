import { CheckCircle2, Clock, FileCode2 } from "lucide-react";
import type { TaskStatus } from "@/data/tasks";

interface TaskStatusBadgeProps {
  status: TaskStatus;
  label: string;
}

export function TaskStatusBadge({ status, label }: TaskStatusBadgeProps) {
  if (status === "completed") {
    return (
      <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-2.5 py-0.5 text-xs font-medium text-[#9ECE6A]">
        <CheckCircle2 className="h-3.5 w-3.5" />
        {label}
      </span>
    );
  }

  if (status === "in-progress") {
    return (
      <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-2.5 py-0.5 text-xs font-medium text-[#9ECE6A]">
        <Clock className="h-3.5 w-3.5" />
        {label}
      </span>
    );
  }

  return (
    <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#18181B] px-2.5 py-0.5 text-xs font-medium text-[#A1A1AA]">
      <FileCode2 className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
