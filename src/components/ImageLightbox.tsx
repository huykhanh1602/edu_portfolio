"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/* eslint-disable @next/next/no-img-element */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ImageLightboxProps {
    src: string;
    alt: string;
    caption?: string;
    open: boolean;
    onClose: () => void;
}

export function ImageLightbox({ src, alt, caption, open, onClose }: ImageLightboxProps) {
    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                    data-motion=""
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    onClick={onClose}
                    className="no-print print:hidden fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
                >
                    <motion.figure
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 8 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        onClick={(event) => event.stopPropagation()}
                        className="max-h-full w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-night p-3"
                    >
                        <img
                            src={src}
                            alt={alt}
                            className="max-h-[72vh] w-full rounded-2xl object-contain"
                        />
                        {caption && (
                            <figcaption className="px-2 py-2 text-xs leading-relaxed text-night-muted">
                                {caption}
                            </figcaption>
                        )}
                    </motion.figure>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Đóng ảnh"
                        className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-night-ink transition-colors duration-150 hover:border-flame/60 hover:text-flame active:scale-[0.98]"
                    >
                        <X className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
