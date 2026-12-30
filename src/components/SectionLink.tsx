"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToSection, type SectionId } from "@/lib/section-nav";

interface SectionLinkProps {
    id: SectionId;
    className?: string;
    children: ReactNode;
}

/**
 * Link tới một section trên trang chủ.
 * - Đang ở "/": cuộn mượt, không reload, đồng bộ hash trên URL.
 * - Ở trang con (/tasks/[id], /summary, /print): điều hướng thường về "/#<id>".
 */
export function SectionLink({ id, className, children }: SectionLinkProps) {
    const isHome = usePathname() === "/";

    return (
        <Link
            href={`/#${id}`}
            className={className}
            onClick={(event) => {
                if (!isHome) return;
                event.preventDefault();
                scrollToSection(id);
            }}
        >
            {children}
        </Link>
    );
}
