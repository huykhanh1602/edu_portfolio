import { ExternalLink, FileText, Presentation, PlayCircle, Quote } from "lucide-react";
import type {
    CodeBlock,
    MediaEmbed,
    PrinciplesBlock,
    PromptComparisonBlock,
    TableBlock,
} from "@/data/tasks";
import { CopyButton } from "@/components/CopyButton";
import { PromptCompare } from "@/components/PromptCompare";

const CARD = "print-card avoid-break rounded-3xl border border-hairline bg-white p-6";
const SUB = "print-card avoid-break rounded-2xl border border-hairline bg-paper-soft p-4";
const H2 = "flex items-center gap-2 text-xl font-semibold tracking-tight text-ink md:text-2xl";
const NOTE = "print-muted mt-2 text-[15px] leading-relaxed text-ink-muted";

/** Sentence-case table header helper */
function isPlaceholder(url: string) {
    return url.includes("[");
}

export function CodeBlocks({ blocks }: { blocks: CodeBlock[] }) {
    return (
        <>
            {blocks.map((block) => (
                <section key={block.id} className={CARD}>
                    <h2 className={H2}>
                        <Quote className="h-5 w-5 text-flame" strokeWidth={1.75} />
                        {block.title}
                    </h2>
                    {block.note && <p className={NOTE}>{block.note}</p>}
                    <div className="relative mt-4">
                        <pre className="overflow-x-auto rounded-2xl border border-hairline bg-paper-soft p-4 pr-12 font-mono text-xs leading-6 whitespace-pre-wrap text-ink sm:text-sm">
                            {block.code}
                        </pre>
                        <CopyButton
                            value={block.code}
                            label={`Sao chép: ${block.title}`}
                            className="absolute top-2.5 right-2.5"
                        />
                    </div>
                </section>
            ))}
        </>
    );
}

export function DataTables({ tables }: { tables: TableBlock[] }) {
    return (
        <>
            {tables.map((table) => (
                <section key={table.id} className={CARD}>
                    <h2 className={H2}>{table.title}</h2>
                    {table.note && <p className={NOTE}>{table.note}</p>}

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-hairline font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                    {table.columns.map((column) => (
                                        <th
                                            key={column}
                                            className="px-3 py-2.5 align-bottom font-semibold whitespace-nowrap first:pl-0 last:pr-0"
                                        >
                                            {column}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline">
                                {table.rows.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {row.map((cell, cellIndex) => (
                                            <td
                                                key={cellIndex}
                                                className={`px-3 py-3 align-top first:pl-0 last:pr-0 ${
                                                    cellIndex === 0
                                                        ? "font-medium text-ink first-letter:uppercase"
                                                        : "print-muted text-ink-muted"
                                                }`}
                                            >
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {table.caption && (
                        <p className="print-muted mt-3 text-xs text-ink-muted">{table.caption}</p>
                    )}
                </section>
            ))}
        </>
    );
}

export function PromptSection({ block }: { block: PromptComparisonBlock }) {
    return (
        <section className={CARD}>
            <h2 className={H2}>So sánh Before / After</h2>
            {block.scenario && <p className={NOTE}>{block.scenario}</p>}
            <div className="mt-4">
                <PromptCompare
                    before={block.before}
                    after={block.after}
                    improvements={block.improvements}
                />
            </div>
        </section>
    );
}

function embedIcon(kind: MediaEmbed["kind"]) {
    switch (kind) {
        case "youtube":
            return PlayCircle;
        case "pdf":
            return FileText;
        case "slides":
            return Presentation;
        default:
            return ExternalLink;
    }
}

export function MediaEmbeds({ embeds }: { embeds: MediaEmbed[] }) {
    return (
        <section className={CARD}>
            <h2 className={H2}>Video demo & sản phẩm đính kèm</h2>

            <div className="mt-4 space-y-4">
                {embeds.map((embed) => {
                    const Icon = embedIcon(embed.kind);
                    const placeholder = isPlaceholder(embed.url);

                    if (embed.kind === "youtube") {
                        return (
                            <figure key={embed.id} className="print-card avoid-break">
                                <figcaption className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                                    <PlayCircle className="h-4 w-4 text-flame" strokeWidth={1.75} />
                                    {embed.title}
                                </figcaption>

                                {placeholder ? (
                                    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-hairline bg-paper-soft text-center">
                                        <PlayCircle
                                            className="h-7 w-7 text-flame"
                                            strokeWidth={1.5}
                                        />
                                        <p className="max-w-xs px-4 text-xs leading-relaxed text-ink-muted">
                                            Chưa có video. Thay <code>[VIDEO_ID]</code> trong{" "}
                                            <code>src/data/tasks.ts</code> bằng ID video YouTube.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-hairline print:hidden">
                                        <iframe
                                            src={embed.url}
                                            title={embed.title}
                                            loading="lazy"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            className="h-full w-full"
                                        />
                                    </div>
                                )}

                                {embed.note && (
                                    <p className="print-muted mt-2 text-xs text-ink-muted">
                                        {embed.note}
                                    </p>
                                )}
                            </figure>
                        );
                    }

                    return (
                        <div key={embed.id} className={SUB}>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                                    <Icon className="h-4 w-4 text-flame" strokeWidth={1.75} />
                                    {embed.title}
                                </span>

                                {placeholder ? (
                                    <span className="rounded-full border border-dashed border-hairline px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
                                        Chưa có liên kết
                                    </span>
                                ) : (
                                    <a
                                        href={embed.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="no-print print:hidden inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:border-flame hover:text-flame"
                                    >
                                        Mở tài liệu
                                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                                    </a>
                                )}
                            </div>

                            {embed.note && (
                                <p className="print-muted mt-2 text-xs leading-relaxed text-ink-muted">
                                    {embed.note}
                                </p>
                            )}

                            {!placeholder && (
                                <p className="hidden font-mono text-[10px] break-all text-ink-muted print:block">
                                    {embed.url}
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export function Principles({ block }: { block: PrinciplesBlock }) {
    return (
        <section className={CARD}>
            <h2 className={H2}>{block.title}</h2>
            {block.note && <p className={NOTE}>{block.note}</p>}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {block.items.map((item, index) => (
                    <div key={item.title} className={SUB}>
                        <p className="font-mono text-[11px] tracking-[0.12em] text-flame tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink">{item.title}</p>
                        <p className="print-muted mt-1.5 text-sm leading-relaxed text-ink-muted">
                            {item.detail}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
