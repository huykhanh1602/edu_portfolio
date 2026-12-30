import { CheckCircle2, Lightbulb, Target } from "lucide-react";
import type { TaskItem } from "@/data/tasks";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import {
    CodeBlocks,
    DataTables,
    MediaEmbeds,
    Principles,
    PromptSection,
} from "@/components/TaskBlocks";

interface TaskDetailContentProps {
    task: TaskItem;
}

const CARD = "print-card avoid-break rounded-3xl border border-hairline bg-white p-6";
const H2 = "flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl";

export function TaskDetailContent({ task }: TaskDetailContentProps) {
    return (
        <div className="mx-auto w-full max-w-3xl space-y-5">
            {/* Objectives */}
            <section className={CARD}>
                <h2 className={H2}>
                    <Target className="h-5 w-5 text-flame" strokeWidth={1.75} />
                    Mục tiêu nhiệm vụ
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink">
                    {task.objectives.map((objective, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                                strokeWidth={1.75}
                            />
                            <span>{objective}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Rich blocks (Rubric Mức 4) */}
            {task.codeBlocks && task.codeBlocks.length > 0 && (
                <CodeBlocks blocks={task.codeBlocks} />
            )}

            {task.tables && task.tables.length > 0 && <DataTables tables={task.tables} />}

            {task.promptComparison && <PromptSection block={task.promptComparison} />}

            {task.mediaEmbeds && task.mediaEmbeds.length > 0 && (
                <MediaEmbeds embeds={task.mediaEmbeds} />
            )}

            {task.principles && <Principles block={task.principles} />}

            {/* Template sections for tasks still awaiting content */}
            {task.templateSections && task.templateSections.length > 0 && (
                <section className="space-y-4">
                    {task.templateSections.map((section, idx) => (
                        <article
                            key={idx}
                            className="print-card avoid-break rounded-3xl border border-dashed border-hairline bg-paper-soft p-6"
                        >
                            <p className="font-mono text-[11px] tracking-[0.12em] text-flame uppercase">
                                {String(idx + 1).padStart(2, "0")}
                            </p>
                            <h2 className="mt-1 text-base font-semibold text-ink">
                                {section.title}
                            </h2>
                            <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                                {section.placeholder}
                            </p>
                        </article>
                    ))}
                </section>
            )}

            {/* Evidence / Image placeholders */}
            <section className="space-y-4">
                <h2 className={H2}>Minh họa & Ảnh chụp màn hình</h2>
                <div
                    className={`grid gap-4 ${
                        task.images.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
                    }`}
                >
                    {task.images.map((image) => (
                        <ImagePlaceholder key={image.src} image={image} />
                    ))}
                </div>
            </section>

            {/* Reflection */}
            <section className="print-card avoid-break rounded-3xl border border-flame/25 bg-paper-soft p-6">
                <h2 className={`${H2} text-flame`}>
                    <Lightbulb className="h-5 w-5" strokeWidth={1.75} />
                    Bài học rút ra & Tự phản tư
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{task.reflection}</p>
            </section>
        </div>
    );
}
