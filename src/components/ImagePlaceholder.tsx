import { ImageIcon } from "lucide-react";
import type { ImageItem } from "@/data/tasks";

interface ImagePlaceholderProps {
    image: ImageItem;
}

export function ImagePlaceholder({ image }: ImagePlaceholderProps) {
    return (
        <figure className="print-card avoid-break overflow-hidden rounded-3xl border border-dashed border-hairline bg-paper-soft">
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-hairline bg-white text-flame">
                    <ImageIcon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-ink">{image.alt}</p>
                    <p className="print-muted text-xs text-ink-muted">
                        Đặt file ảnh tại:{" "}
                        <code className="rounded-md border border-hairline bg-white px-1.5 py-0.5 font-mono text-[11px] text-flame">
                            {image.recommendedName}
                        </code>
                    </p>
                </div>
                <p className="print-muted max-w-lg text-[11px] leading-relaxed text-ink-muted">
                    Khi đã có ảnh, thay khối placeholder này bằng thẻ{" "}
                    <code className="rounded-md border border-hairline bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#22C55E]">
                        <img src="{image.src}" alt="{image.alt}" />
                    </code>
                    .
                </p>
            </div>
            <figcaption className="print-muted border-t border-hairline bg-white px-4 py-2.5 text-xs text-ink-muted">
                {image.caption}
            </figcaption>
        </figure>
    );
}
