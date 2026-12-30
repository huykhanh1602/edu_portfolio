"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { PromptComparison } from "@/data/tasks";
import { CopyButton } from "@/components/CopyButton";

type View = "before" | "both" | "after";

/** Shared easing curve — DESIGN.md §6 */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

const VIEWS: { id: View; label: string }[] = [
    { id: "before", label: "Before" },
    { id: "both", label: "So sánh" },
    { id: "after", label: "After" },
];

function PromptPanel({ data, tone }: { data: PromptComparison; tone: "before" | "after" }) {
    const isAfter = tone === "after";

    return (
        <article
            className={`print-card avoid-break flex flex-col rounded-2xl border bg-paper-soft p-5 ${
                isAfter ? "border-[#22C55E]/35" : "border-hairline"
            }`}
        >
            <div className="mb-3">
                <span
                    className={`print-badge inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] ${
                        isAfter
                            ? "border-[#22C55E]/35 bg-[#22C55E]/10 text-[#16A34A]"
                            : "border-hairline bg-white text-ink-muted"
                    }`}
                >
                    {isAfter ? (
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    ) : (
                        <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                    )}
                    {data.label}
                </span>
            </div>

            <div className="relative mb-4">
                <pre className="rounded-xl border border-hairline bg-white p-4 pr-11 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">
                    {data.prompt}
                </pre>
                <CopyButton
                    value={data.prompt}
                    label="Sao chép prompt"
                    className="absolute top-2.5 right-2.5"
                />
            </div>

            <p className="print-muted mb-3 text-sm leading-relaxed text-ink-muted">
                <strong className="font-semibold text-ink">Nhận xét đầu ra: </strong>
                {data.outputSummary}
            </p>

            <ul className="mt-auto space-y-1.5 border-t border-hairline pt-3 text-xs text-ink-muted">
                {data.issuesOrStrengths.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                        <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isAfter ? "bg-[#22C55E]" : "bg-ink-muted"
                            }`}
                        />
                        <span className={isAfter ? "text-ink" : undefined}>{item}</span>
                    </li>
                ))}
            </ul>
        </article>
    );
}

interface PromptCompareProps {
    before: PromptComparison;
    after: PromptComparison;
    improvements?: string[];
}

export function PromptCompare({ before, after, improvements }: PromptCompareProps) {
    const [view, setView] = useState<View>("both");

    return (
        <div className="space-y-4">
            {/* Capsule toggle */}
            <div className="no-print print:hidden inline-flex items-center gap-1 rounded-full border border-hairline bg-paper-soft p-1">
                {VIEWS.map((item) => {
                    const active = view === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setView(item.id)}
                            aria-pressed={active}
                            className="relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs tracking-[0.08em] transition-colors duration-150 active:scale-[0.98]"
                        >
                            {active && (
                                <motion.span
                                    layoutId="prompt-compare-tab"
                                    data-motion=""
                                    className="absolute inset-0 rounded-full bg-flame"
                                    transition={SPRING}
                                />
                            )}
                            <span
                                className={`relative z-10 ${
                                    active ? "font-medium text-white" : "text-ink-muted"
                                }`}
                            >
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* On-screen comparison with smooth swap */}
            <div className="no-print print:hidden">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={view}
                        data-motion=""
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={`grid gap-4 ${
                            view === "both" ? "lg:grid-cols-2" : "grid-cols-1"
                        }`}
                    >
                        {view !== "after" && <PromptPanel data={before} tone="before" />}
                        {view !== "before" && <PromptPanel data={after} tone="after" />}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Print always shows the full Before / After pair */}
            <div className="hidden gap-4 print:grid print:grid-cols-2">
                <PromptPanel data={before} tone="before" />
                <PromptPanel data={after} tone="after" />
            </div>

            {improvements && improvements.length > 0 && (
                <div className="print-card avoid-break rounded-2xl border border-hairline bg-white p-5">
                    <h3 className="kicker mb-3">Các yếu tố giúp Prompt cải tiến hiệu quả hơn</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {improvements.map((item, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl border border-hairline bg-paper-soft px-3.5 py-2.5 text-sm leading-relaxed text-ink"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
