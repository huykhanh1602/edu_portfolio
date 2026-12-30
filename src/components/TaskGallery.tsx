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
                                    className="absolute inset-0 rounded-full bg-flame"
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
                                    className="glass-dark print-card avoid-break group relative flex h-full min-h-[232px] flex-col rounded-3xl p-6 transition-[background-color,border-color] duration-200 hover:border-flame/60 hover:bg-white/[0.09]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="font-mono text-xs tracking-[0.12em] text-flame tabular-nums">
                                            {String(task.number).padStart(2, "0")}
                                        </span>
                                        <TaskStatusBadge
                                            status={task.status}
                                            label={task.statusLabel}
                                        />
                                    </div>

                                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-night-ink transition-colors duration-150 group-hover:text-flame">
                                        {task.shortTitle}
                                    </h3>

                                    <div className="mt-3 h-px w-full bg-white/10" />

                                    <p className="mt-3 flex-1 text-sm leading-relaxed text-night-muted">
                                        {task.summary}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between gap-3">
                                        <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-night-muted uppercase">
                                            {isAi ? "AI" : "Kỹ năng số"}
                                        </span>
                                        <span className="no-print flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-night-ink transition-colors duration-150 group-hover:border-flame group-hover:bg-flame group-hover:text-white">
                                            <ArrowUpRight
                                                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                strokeWidth={1.75}
                                            />
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
