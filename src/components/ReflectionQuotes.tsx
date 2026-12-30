import { Star } from "lucide-react";
import { profileInfo } from "@/data/portfolio";

interface ReflectionItem {
    /** Nhóm kỹ năng mà lời phản tư đề cập */
    group: string;
    /** Nhiệm vụ minh chứng */
    evidence: string;
    /** Lời tự phản tư ngắn gọn */
    quote: string;
    /** Mức độ tự tin / hoàn thiện (1–5) */
    confidence: number;
}

const REFLECTIONS: ReflectionItem[] = [
    {
        group: "Quản lý dữ liệu & không gian số",
        evidence: "Nhiệm vụ 01 – 02",
        quote: "Một cây thư mục rõ ràng cùng quy tắc đặt tên nhất quán tiết kiệm thời gian hơn hẳn việc nhớ vị trí từng tệp.",
        confidence: 5,
    },
    {
        group: "Tìm kiếm & đánh giá thông tin",
        evidence: "Nhiệm vụ 02 – 03",
        quote: "Toán tử nâng cao chỉ phát huy khi đi kèm bước kiểm chứng nguồn; mình luôn đối chiếu ít nhất hai nguồn độc lập trước khi trích dẫn.",
        confidence: 4,
    },
    {
        group: "Prompt có cấu trúc & liêm chính số",
        evidence: "Nhiệm vụ 03 – 06",
        quote: "Prompt tốt bắt đầu từ yêu cầu rõ ràng, không phải câu lệnh dài; vai trò, ràng buộc và định dạng đầu ra quyết định chất lượng phản hồi.",
        confidence: 4,
    },
];

/** Khối trích dẫn tự phản tư — dark glass trên nền dải sóng ấm */
export function ReflectionQuotes() {
    return (
        <section className="night-section dark-ribbons print-card avoid-break relative overflow-hidden rounded-[32px] p-5 md:rounded-[36px] md:p-7">
            <div
                aria-hidden
                className="pointer-events-none print:hidden absolute -top-20 right-0 h-56 w-56 rounded-full bg-flame/15 blur-3xl"
            />

            <div className="relative flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="kicker">Tự phản tư</p>
                    <h3 className="mt-2 text-2xl leading-[1.15] font-semibold tracking-tight text-night-ink md:text-3xl">
                        Dấu <span className="text-flame">”</span> sau sáu nhiệm vụ
                    </h3>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-night-muted">
                    Ba lời phản tư ngắn ghi lại mức độ tự tin và bài học cá nhân theo từng nhóm năng
                    lực cốt lõi.
                </p>
            </div>

            <div className="relative mt-6 grid gap-4 md:grid-cols-3">
                {REFLECTIONS.map((item) => (
                    <article
                        key={item.group}
                        className="glass-dark print-card avoid-break relative flex h-full flex-col overflow-hidden rounded-3xl p-5 md:p-6"
                    >
                        <span
                            aria-hidden
                            className="print-deco pointer-events-none print:hidden absolute -top-5 right-3 font-serif text-7xl leading-none text-white/[0.08] select-none"
                        >
                            ”
                        </span>

                        <div className="flex items-center justify-between gap-3">
                            <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-night-muted uppercase">
                                {item.evidence}
                            </span>
                            <div className="print-deco print:hidden flex items-center gap-0.5">
                                <span className="sr-only">Độ tự tin {item.confidence} trên 5</span>
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        className={`h-3.5 w-3.5 ${
                                            index < item.confidence
                                                ? "fill-flame text-flame"
                                                : "fill-white/10 text-white/20"
                                        }`}
                                        strokeWidth={1.5}
                                    />
                                ))}
                            </div>
                        </div>

                        <p className="relative mt-4 flex-1 text-[15px] leading-relaxed text-night-ink">
                            “{item.quote}”
                        </p>

                        <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-flame font-mono text-[11px] font-bold tracking-tight text-white shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)] ring-1 ring-white/25 ring-inset">
                                {profileInfo.initials}
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-night-ink">
                                    {item.group}
                                </p>
                                <p className="print-muted truncate text-[11px] text-night-muted">
                                    Tự đánh giá mức độ hoàn thiện
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
