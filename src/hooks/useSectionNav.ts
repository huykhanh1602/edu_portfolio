"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
    SECTION_IDS,
    isSpyLocked,
    lockSpy,
    scrollToSection,
    unlockSpy,
    type SectionId,
} from "@/lib/section-nav";

/** Cuộn im lặng bao lâu thì coi như đã tới đích (ms) */
const SCROLL_IDLE_MS = 150;

const OBSERVER_OPTIONS: IntersectionObserverInit = {
    // Dải quan sát mỏng (~10%) quanh giữa viewport
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0,
};

interface SectionNav {
    /** Section đang được highlight */
    activeId: SectionId | null;
    /** true khi đang đứng ở trang chủ single-page */
    isHome: boolean;
    /** Điều hướng trong trang chủ: đổi pill ngay → khoá spy → cuộn mượt */
    goToSection: (id: SectionId) => void;
}

export function useSectionNav(): SectionNav {
    const pathname = usePathname();
    const isHome = pathname === "/";

    const [activeId, setActiveId] = useState<SectionId>("trang-chu");
    const visibleRef = useRef<Map<SectionId, boolean>>(new Map());
    const idleTimerRef = useRef<number | null>(null);

    const syncFromViewport = useCallback(() => {
        const current = SECTION_IDS.find((id) => visibleRef.current.get(id));
        if (current) setActiveId(current);
    }, []);

    // 1) Scroll-spy bằng IntersectionObserver — chỉ chạy trên trang chủ
    useEffect(() => {
        if (!isHome) return;

        const visible = visibleRef.current;

        const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
            (section): section is HTMLElement => section !== null,
        );
        if (sections.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                visible.set(entry.target.id as SectionId, entry.isIntersecting);
            }
            if (isSpyLocked()) return;
            syncFromViewport();
        }, OBSERVER_OPTIONS);

        sections.forEach((section) => observer.observe(section));

        return () => {
            observer.disconnect();
            visible.clear();
        };
    }, [isHome, syncFromViewport]);

    // 2) Nhả khoá ngay khi cú cuộn mượt dừng lại (thay vì chờ hết mốc thời gian)
    useEffect(() => {
        if (!isHome) return;

        const settle = () => {
            idleTimerRef.current = null;
            unlockSpy();
            syncFromViewport();
        };

        const handleScroll = () => {
            if (!isSpyLocked()) return;
            if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
            idleTimerRef.current = window.setTimeout(settle, SCROLL_IDLE_MS);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
        };
    }, [isHome, syncFromViewport]);

    const goToSection = useCallback((id: SectionId) => {
        // Đổi pill trước khi cuộn để người dùng thấy phản hồi tức thì
        setActiveId(id);
        lockSpy();
        scrollToSection(id);
    }, []);

    // Ở trang con thì highlight theo route, không theo scroll-spy
    const activeSection: SectionId | null = isHome
        ? activeId
        : pathname.startsWith("/tasks")
          ? "nhiem-vu"
          : pathname.startsWith("/summary")
            ? "tong-ket"
            : null;

    return { activeId: activeSection, isHome, goToSection };
}
