import {
    CheckCircle2,
    FolderTree,
    Lightbulb,
    Search,
    ShieldCheck,
    Sparkles,
    Target,
} from "lucide-react";
import type { TaskItem } from "@/data/tasks";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { CopyButton } from "@/components/CopyButton";
import { PromptCompare } from "@/components/PromptCompare";

interface TaskDetailContentProps {
    task: TaskItem;
}

const CARD = "print-card avoid-break rounded-2xl border border-hairline bg-surface p-6";
const H2 = "flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl";

export function TaskDetailContent({ task }: TaskDetailContentProps) {
    return (
        <div className="mx-auto w-full max-w-3xl space-y-5">
            {/* Objectives */}
            <section className={CARD}>
                <h2 className={H2}>
                    <Target className="h-5 w-5 text-accent" strokeWidth={1.75} />
                    Mục tiêu nhiệm vụ
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink">
                    {task.objectives.map((objective, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                                strokeWidth={1.75}
                            />
                            <span>{objective}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Task 1: Folder tree */}
            {task.folderTree && (
                <section className={CARD}>
                    <h2 className={H2}>
                        <FolderTree className="h-5 w-5 text-accent" strokeWidth={1.75} />
                        Cấu trúc cây thư mục đề xuất
                    </h2>
                    <div className="relative mt-4">
                        <pre className="overflow-x-auto rounded-xl border border-hairline bg-canvas p-4 pr-12 font-mono text-xs leading-6 text-ink sm:text-sm">
                            {task.folderTree}
                        </pre>
                        <CopyButton
                            value={task.folderTree}
                            label="Sao chép cây thư mục"
                            className="absolute top-2.5 right-2.5"
                        />
                    </div>
                </section>
            )}

            {/* Task 1: Naming rules */}
            {task.namingRules && task.namingRules.length > 0 && (
                <section className={CARD}>
                    <h2 className={H2}>Quy tắc đặt tên tệp và thư mục</h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-hairline font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                    <th className="py-2.5 pr-4 font-semibold">Mẫu quy tắc</th>
                                    <th className="px-4 py-2.5 font-semibold">Ví dụ</th>
                                    <th className="py-2.5 pl-4 font-semibold">Ý nghĩa</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline">
                                {task.namingRules.map((rule, idx) => (
                                    <tr key={idx}>
                                        <td className="py-3 pr-4 align-top">
                                            <code className="rounded-md border border-hairline bg-surface-hover px-2 py-0.5 font-mono text-xs text-accent">
                                                {rule.pattern}
                                            </code>
                                        </td>
                                        <td className="px-4 py-3 align-top">
                                            <code className="rounded-md border border-hairline bg-surface-hover px-2 py-0.5 font-mono text-xs text-mint">
                                                {rule.example}
                                            </code>
                                        </td>
                                        <td className="print-muted py-3 pl-4 align-top text-[15px] leading-relaxed text-ink-muted">
                                            {rule.meaning}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            {/* Task 1: Design reasons */}
            {task.designReasons && task.designReasons.length > 0 && (
                <section className={CARD}>
                    <h2 className={H2}>Lý do thiết kế cấu trúc</h2>
                    <div className="mt-4 space-y-3">
                        {task.designReasons.map((reason, idx) => (
                            <div
                                key={idx}
                                className="print-card avoid-break rounded-xl border border-hairline bg-surface-hover p-4"
                            >
                                <p className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
                                    {String(idx + 1).padStart(2, "0")}
                                </p>
                                <p className="mt-1 text-sm font-semibold text-ink">
                                    {reason.title}
                                </p>
                                <p className="print-muted mt-1.5 text-[15px] leading-relaxed text-ink-muted">
                                    {reason.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Task 2: Search operators */}
            {task.searchOperators && task.searchOperators.length > 0 && (
                <section className={CARD}>
                    <h2 className={H2}>
                        <Search className="h-5 w-5 text-accent" strokeWidth={1.75} />
                        Bảng toán tử tìm kiếm nâng cao
                    </h2>
                    {task.searchTopic && (
                        <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                            {task.searchTopic}
                        </p>
                    )}
                    <div className="mt-4 space-y-3">
                        {task.searchOperators.map((op, idx) => (
                            <div
                                key={idx}
                                className="print-card avoid-break rounded-xl border border-hairline bg-surface-hover p-4"
                            >
                                <div className="flex flex-wrap items-center gap-2">
                                    <code className="rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                                        {op.operator}
                                    </code>
                                    <code className="font-mono text-xs text-ink-muted">
                                        {op.syntax}
                                    </code>
                                </div>
                                <p className="print-muted mt-2 text-sm leading-relaxed text-ink-muted">
                                    {op.purpose}
                                </p>
                                <div className="relative mt-3">
                                    <pre className="overflow-x-auto rounded-xl border border-hairline bg-canvas p-3 pr-12 font-mono text-xs leading-relaxed whitespace-pre-wrap text-mint">
                                        {op.exampleQuery}
                                    </pre>
                                    <CopyButton
                                        value={op.exampleQuery}
                                        label="Sao chép truy vấn"
                                        className="absolute top-2 right-2"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Task 2: Reliability criteria */}
            {task.reliabilityCriteria && task.reliabilityCriteria.length > 0 && (
                <section className={CARD}>
                    <h2 className={H2}>
                        <ShieldCheck className="h-5 w-5 text-mint" strokeWidth={1.75} />
                        Phân tích độ tin cậy nguồn thông tin
                    </h2>
                    <div className="mt-4 space-y-3">
                        {task.reliabilityCriteria.map((criterion, idx) => (
                            <div
                                key={idx}
                                className="print-card avoid-break rounded-xl border border-hairline bg-surface-hover p-4"
                            >
                                <p className="text-sm font-semibold text-ink">{criterion.name}</p>
                                <p className="print-accent mt-1 text-xs font-medium text-accent">
                                    {criterion.question}
                                </p>
                                <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                                    {criterion.evaluation}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Task 3: Before / After prompt comparison */}
            {task.promptBefore && task.promptAfter && (
                <section className="space-y-4">
                    <div>
                        <h2 className={H2}>
                            <Sparkles className="h-5 w-5 text-violet" strokeWidth={1.75} />
                            So sánh song song Before / After
                        </h2>
                        {task.promptScenario && (
                            <p className="print-muted mt-2 text-[15px] leading-relaxed text-ink-muted">
                                {task.promptScenario}
                            </p>
                        )}
                    </div>

                    <PromptCompare
                        before={task.promptBefore}
                        after={task.promptAfter}
                        improvements={task.promptKeyImprovements}
                    />
                </section>
            )}

            {/* Template sections for Tasks 4-6 */}
            {task.templateSections && task.templateSections.length > 0 && (
                <section className="space-y-4">
                    {task.templateSections.map((section, idx) => (
                        <article
                            key={idx}
                            className="print-card avoid-break rounded-2xl border border-dashed border-hairline bg-surface p-6"
                        >
                            <p className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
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
            <section className="print-card avoid-break rounded-2xl border border-accent/25 bg-surface p-6">
                <h2 className={`${H2} text-accent`}>
                    <Lightbulb className="h-5 w-5" strokeWidth={1.75} />
                    Bài học rút ra & Tự phản tư
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{task.reflection}</p>
            </section>
        </div>
    );
}
