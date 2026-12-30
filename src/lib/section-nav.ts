"use client";

/**
 * Điều hướng single-page cho trang chủ (4 section nối tiếp).
 * Trạng thái khoá scroll-spy nằm ở module scope để mọi nút bấm
 * (navbar desktop, menu di động, CTA ở Hero) đều tạm dừng
 * IntersectionObserver trong lúc cuộn mượt → pill cam không nhảy giật.
 */

export const SECTION_IDS = ["trang-chu", "thong-tin", "nhiem-vu", "tong-ket"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Chặn trên cho thời gian khoá, phòng khi trình duyệt không bắn event scroll */
const MAX_LOCK_MS = 1200;

let spyLocked = false;
let lockTimeout: number | null = null;

export function isSpyLocked(): boolean {
    return spyLocked;
}

/** Khoá scroll-spy ngay lập tức + tự mở khoá tối đa sau MAX_LOCK_MS */
export function lockSpy(): void {
    if (typeof window === "undefined") return;
    spyLocked = true;
    if (lockTimeout !== null) window.clearTimeout(lockTimeout);
    lockTimeout = window.setTimeout(() => {
        spyLocked = false;
        lockTimeout = null;
    }, MAX_LOCK_MS);
}

export function unlockSpy(): void {
    spyLocked = false;
    if (lockTimeout !== null && typeof window !== "undefined") {
        window.clearTimeout(lockTimeout);
        lockTimeout = null;
    }
}

export function prefersReducedMotion(): boolean {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Cuộn mượt tới section và đồng bộ hash trên URL mà không reload */
export function scrollToSection(id: SectionId): void {
    if (typeof window === "undefined") return;
    const target = document.getElementById(id);
    if (!target) return;

    lockSpy();
    target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
}
