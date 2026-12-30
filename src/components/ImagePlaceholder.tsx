import { ImageIcon } from "lucide-react";
import type { ImageItem } from "@/data/tasks";

interface ImagePlaceholderProps {
  image: ImageItem;
}

export function ImagePlaceholder({ image }: ImagePlaceholderProps) {
  return (
    <figure className="print-card avoid-break overflow-hidden rounded-xl border border-dashed border-[#27272A] bg-[#111116]">
      <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#18181B] text-[#7AA2F7]">
          <ImageIcon className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#E4E4E7]">{image.alt}</p>
          <p className="print-muted text-xs text-[#A1A1AA]">
            Đặt file ảnh tại:{" "}
            <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-[11px] text-[#7AA2F7]">
              {image.recommendedName}
            </code>
          </p>
        </div>
        <p className="print-muted max-w-lg text-[11px] text-[#A1A1AA]">
          Khi đã có ảnh, thay khối placeholder này bằng thẻ{" "}
          <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-[11px] text-[#9ECE6A]">
            &lt;img src=&quot;{image.src}&quot; alt=&quot;{image.alt}&quot; /&gt;
          </code>
          .
        </p>
      </div>
      <figcaption className="print-muted border-t border-[#27272A] bg-[#18181B]/60 px-4 py-2.5 text-xs text-[#A1A1AA]">
        {image.caption}
      </figcaption>
    </figure>
  );
}
