"use client";

import { useState } from "react";
import { ImageIcon, Maximize2 } from "lucide-react";
import type { ImageItem } from "@/data/tasks";
import { ImageLightbox } from "@/components/ImageLightbox";

/* eslint-disable @next/next/no-img-element */

interface ImagePlaceholderProps {
    image: ImageItem;
}

export function ImagePlaceholder({ image }: ImagePlaceholderProps) {
    const [missing, setMissing] = useState(false);
    const [open, setOpen] = useState(false);

    // File ảnh chưa được đặt vào public/images → giữ placeholder gọn đẹp
    if (missing) {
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
                </div>
                <figcaption className="print-muted border-t border-hairline bg-white px-4 py-2.5 text-xs text-ink-muted">
                    {image.caption}
                </figcaption>
            </figure>
        );
    }

    return (
        <>
            <figure className="print-card avoid-break overflow-hidden rounded-3xl border border-hairline bg-paper-soft">
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label={`Phóng to ảnh: ${image.alt}`}
                    className="no-print print:hidden group relative block w-full cursor-zoom-in overflow-hidden"
                >
                    <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        onError={() => setMissing(true)}
                        className="w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                    <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-night/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                </button>

                {/* Print fallback: ảnh hiển thị trực tiếp, không cần tương tác */}
                <div className="hidden print:block">
                    <img src={image.src} alt={image.alt} className="w-full" />
                </div>

                <figcaption className="print-muted border-t border-hairline bg-white px-4 py-2.5 text-xs text-ink-muted">
                    {image.caption}
                </figcaption>
            </figure>

            <ImageLightbox
                src={image.src}
                alt={image.alt}
                caption={image.caption}
                open={open}
                onClose={() => setOpen(false)}
            />
        </>
    );
}
