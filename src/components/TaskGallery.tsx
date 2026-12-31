"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { tasks } from "@/data/tasks";
import { TaskStatusBadge } from "@/components/TaskStatusBadge";
import { EASE } from "@/components/MotionCard";

type Filter = "all" | "digital" | "ai";

const FILTERS: { id: Filter; label: string }[] = [
    { id: "all", label: "Tất cả" },
    { id: "digital", label: "Kỹ năng số" },
    { id: "ai", label: "Ứng dụng AI" },
];

/** Tasks 3, 5, 6 belong to the AI / creative group */
const AI_TASKS = new Set([3, 5, 6]);

const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

/** Mini skeleton / illustration per task inside the stacked preview */
function PreviewSkeleton({ number }: { number: number }) {
    if (number === 1) {
        return (
            <div aria-hidden className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-[3px] bg-flame/70" />
                    <span className="h-1.5 w-24 rounded-full bg-ink/15" />
                </div>
                <div className="ml-3.5 space-y-1.5 border-l border-dashed border-edge pl-2.5">
                    <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-[2px] bg-ink/25" />
                        <span className="h-1.5 w-16 rounded-full bg-ink/10" />
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-[2px] bg-ink/25" />
                        <span className="h-1.5 w-20 rounded-full bg-ink/10" />
                    </div>
                    <div className="ml-3 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-[2px] bg-flame/60" />
                        <span className="h-1.5 w-14 rounded-full bg-ink/10" />
                    </div>
                </div>
            </div>
        );
    }

    if (number === 2) {
        return (
            <div aria-hidden>
                <div className="flex items-center gap-2 rounded-lg border border-hairline bg-paper-soft px-2.5 py-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-ink/30" />
                    <span className="h-1.5 w-20 rounded-full bg-ink/15" />
                </div>
                <div className="mt-2 space-y-1.5">
                    {[0, 1, 2].map((row) => (
                        <div key={row} className="flex items-center gap-2">
                            <span className="h-4 w-4 shrink-0 rounded-[4px] bg-flame/20" />
                            <div className="flex-1 space-y-1">
                                <span className="block h-1.5 w-4/5 rounded-full bg-ink/15" />
                                <span className="block h-1.5 w-3/5 rounded-full bg-ink/10" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (number === 3) {
        return (
            <div aria-hidden className="space-y-1.5">
                <div className="ml-auto w-[72%] rounded-lg rounded-br-sm bg-flame/15 px-2.5 py-1.5">
                    <span className="block h-1.5 w-full rounded-full bg-flame/50" />
                    <span className="mt-1 block h-1.5 w-3/5 rounded-full bg-flame/35" />
                </div>
                <div className="w-[82%] rounded-lg rounded-bl-sm border border-hairline bg-paper-soft px-2.5 py-1.5">
                    <span className="block h-1.5 w-full rounded-full bg-ink/15" />
                    <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-ink/10" />
                    <span className="mt-1 block h-1.5 w-2/5 rounded-full bg-ink/10" />
                </div>
            </div>
        );
    }

    if (number === 4) {
        return (
            <div aria-hidden>
                <div className="flex items-center">
                    <span className="h-5 w-5 rounded-full border-2 border-paper bg-flame/70" />
                    <span className="-ml-1.5 h-5 w-5 rounded-full border-2 border-paper bg-ink/30" />
                    <span className="-ml-1.5 h-5 w-5 rounded-full border-2 border-paper bg-arch" />
                    <span className="-ml-1.5 flex h-5 items-center justify-center rounded-full border border-dashed border-edge px-2 font-mono text-[8px] text-ink-muted">
                        +2
                    </span>
                </div>
                <div className="mt-2 space-y-1.5">
                    <span className="block h-1.5 w-4/5 rounded-full bg-ink/15" />
                    <span className="block h-1.5 w-3/5 rounded-full bg-ink/10" />
                    <span className="block h-1.5 w-2/3 rounded-full bg-ink/10" />
                </div>
            </div>
        );
    }

    if (number === 5) {
        return (
            <div aria-hidden className="flex items-center gap-2.5">
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-arch-soft via-arch to-flame">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                        <path
                            d="M12 3 C12.8 8 14.5 9.8 19 11 C14.5 12.2 12.8 14 12 19 C11.2 14 9.5 12.2 5 11 C9.5 9.8 11.2 8 12 3 Z"
                            stroke="#ffffff"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <div className="flex-1 space-y-1.5">
                    <span className="block h-1.5 w-4/5 rounded-full bg-ink/15" />
                    <span className="block h-1.5 w-full rounded-full bg-ink/10" />
                    <span className="block h-1.5 w-2/3 rounded-full bg-ink/10" />
                </div>
            </div>
        );
    }

    return (
        <div aria-hidden className="space-y-1.5">
            {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-1.5">
                    <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                    </span>
                    <span
                        className={`h-1.5 rounded-full ${
                            row === 0 ? "w-4/5 bg-ink/15" : "w-3/5 bg-ink/10"
                        }`}
                    />
                </div>
            ))}
        </div>
    );
}

export function TaskGallery() {
    const [filter, setFilter] = useState<Filter>("all");

    const visible = tasks.filter((task) => {
        if (filter === "all") return true;
        const isAi = AI_TASKS.has(task.number);
        return filter === "ai" ? isAi : !isAi;
    });

    return (
        <div className="mt-8 space-y-8">
            {/* Capsule filter */}
            <div className="no-print print:hidden flex flex-wrap items-center gap-2">
                {FILTERS.map((item) => {
                    const active = filter === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setFilter(item.id)}
                            aria-pressed={active}
                            className="relative cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-150 active:scale-[0.98]"
                        >
                            {active && (
                                <motion.span
                                    layoutId="task-filter-pill"
                                    data-motion=""
                                    className="absolute inset-0 rounded-full bg-flame shadow-[0_6px_18px_-6px_rgba(253,133,58,0.6)] ring-1 ring-white/25 ring-inset"
                                    transition={SPRING}
                                />
                            )}
                            <span
                                className={`relative z-10 whitespace-nowrap ${
                                    active
                                        ? "font-medium text-white"
                                        : "text-night-muted hover:text-night-ink"
                                }`}
                            >
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Glass card grid */}
            <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((task, index) => {
                        const isAi = AI_TASKS.has(task.number);
                        return (
                            <motion.div
                                key={task.id}
                                layout
                                data-motion=""
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
                                whileHover={{ y: -3 }}
                                className="print:transform-none h-full"
                            >
                                <Link
                                    href={`/tasks/${task.id}`}
                                    className="glass-dark print-card avoid-break group relative flex h-full min-h-[356px] flex-col rounded-3xl p-5 transition-[background-color,border-color,box-shadow] duration-200 hover:border-flame/60 hover:bg-white/[0.09] hover:shadow-[0_26px_54px_-34px_rgba(253,133,58,0.55)]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        {/* Sticker số hiệu nhỏ kiểu băng dán */}
                                        <span className="inline-flex shrink-0 items-center border-b border-flame/50 pb-0.5 font-mono text-[11px] tracking-[0.14em] text-flame tabular-nums">
                                            TASK-{String(task.number).padStart(2, "0")}
                                        </span>
                                        <TaskStatusBadge
                                            status={task.status}
                                            label={task.statusLabel}
                                        />
                                    </div>

                                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-night-ink transition-colors duration-150 group-hover:text-flame">
                                        {task.shortTitle}
                                    </h3>

                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-night-muted">
                                        {task.summary}
                                    </p>

                                    {/* Stacked preview frame — 2 mờ phía sau + card ngà chính */}
                                    <div className="print-deco print:hidden relative mt-5 h-[164px]">
                                        <span
                                            aria-hidden
                                            className="pointer-events-none absolute inset-x-10 top-0 h-6 rounded-t-xl border border-white/10 bg-white/[0.05]"
                                        />
                                        <span
                                            aria-hidden
                                            className="pointer-events-none absolute inset-x-5 top-2.5 h-6 rounded-t-2xl border border-white/15 bg-white/[0.08]"
                                        />
                                        <div className="absolute inset-x-0 top-5 bottom-0 overflow-hidden rounded-2xl border border-hairline bg-paper p-3.5 shadow-[0_-12px_32px_-24px_rgba(0,0,0,0.9)]">
                                            <div className="flex items-start justify-between gap-2">
                                                {/* Tiêu đề phụ xuống dòng tự nhiên — không cắt dấu ... */}
                                                <p className="max-w-[150px] font-mono text-[10px] leading-[1.45] tracking-[0.1em] text-ink uppercase">
                                                    {task.category}
                                                </p>
                                                <span className="shrink-0 rounded-full border border-hairline bg-paper-soft px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-ink-muted uppercase">
                                                    {isAi ? "AI" : "Kỹ năng số"}
                                                </span>
                                            </div>
                                            <div className="mt-2.5 max-w-[72%]">
                                                <PreviewSkeleton number={task.number} />
                                            </div>
                                            {/* Vạch chéo /// viết tay ở góc trống bên phải */}
                                            <svg
                                                aria-hidden
                                                viewBox="0 0 40 18"
                                                fill="none"
                                                className="pointer-events-none print:hidden absolute top-9 right-3.5 h-4 w-9 opacity-60"
                                            >
                                                <path
                                                    d="M6 15 L12 3"
                                                    stroke="#FD853A"
                                                    strokeWidth="1.4"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M14 15 L20 3"
                                                    stroke="#FD853A"
                                                    strokeWidth="1.4"
                                                    strokeLinecap="round"
                                                />
                                                <path
                                                    d="M22 15 L28 3"
                                                    stroke="#FD853A"
                                                    strokeWidth="1.4"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Notched circular arrow button */}
                                    <span className="no-print print:hidden absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1D2939] text-night-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] ring-4 ring-night transition-[background-color,border-color,color,box-shadow] duration-200 group-hover:border-flame group-hover:bg-flame group-hover:text-white group-hover:shadow-[0_0_26px_-4px_rgba(253,133,58,0.75)]">
                                        <ArrowUpRight
                                            className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45"
                                            strokeWidth={1.75}
                                        />
                                    </span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {/* Filter/page indicator strip */}
            <div
                aria-hidden
                className="no-print print:hidden flex items-center justify-center gap-2 pt-1"
            >
                {FILTERS.map((item) => {
                    const active = filter === item.id;
                    return (
                        <span
                            key={item.id}
                            className={`h-1.5 rounded-full transition-all duration-200 ${
                                active
                                    ? "w-8 bg-flame shadow-[0_0_12px_0_rgba(253,133,58,0.5)]"
                                    : "w-1.5 bg-white/25"
                            }`}
                        />
                    );
                })}
            </div>
        </div>
    );
}
