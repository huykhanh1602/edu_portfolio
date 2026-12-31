import type { ReactNode } from "react";

/**
 * Bộ doodle "street" vẽ tay — chỉ trang trí, không bao giờ chặn chuột,
 * và luôn bị ẩn khi in / xuất PDF.
 */
const STROKE = "#FD853A";

/** Vị trí đặt doodle: absolute + xoay tĩnh (xoay nằm ở lớp bọc, không đè animation) */
function Spot({ className = "", children }: { className?: string; children: ReactNode }) {
    return <span className={`absolute block ${className}`}>{children}</span>;
}

/** Ngôi sao 4 cánh nhấp nháy */
function SparkleStar({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden className={`doodle-twinkle ${className}`}>
            <path
                d="M16 3.5 C17.2 11 19.4 13.6 26.5 15.5 C19.4 17.4 17.2 20 16 27.5 C14.8 20 12.6 17.4 5.5 15.5 C12.6 13.6 14.8 11 16 3.5 Z"
                stroke={STROKE}
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/** Mũi tên ngoằn ngoèo kiểu bút dạ */
function SquiggleArrow({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 48" fill="none" aria-hidden className={className}>
            <path
                d="M4 6 C18 1 27 13 35 18 C44 24 52 26 58 41"
                stroke={STROKE}
                strokeWidth="1.6"
                strokeLinecap="round"
            />
            <path
                d="M48 37 L58 41 L60 31"
                stroke={STROKE}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/** Dãy vạch chéo /// */
function HatchTicks({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 40 20" fill="none" aria-hidden className={className}>
            <path d="M5 17 L13 3" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M14 17 L22 3" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M23 17 L31 3" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M32 17 L38 6" stroke={STROKE} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

/** Dấu + viết tay */
function PlusMark({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
            <path d="M12 4 L12 20" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4 12 L20 12" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

/** Dấu × viết tay */
function CrossMark({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
            <path d="M5 6 L19 18" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M19 6 L6 18" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

/** Con dấu tròn chữ xoay chậm */
function CircularStamp({ id, className = "" }: { id: string; className?: string }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden
            className={`doodle-spin-slow ${className}`}
        >
            <defs>
                <path
                    id={id}
                    fill="none"
                    d="M60 60 m -43 0 a 43 43 0 1 1 86 0 a 43 43 0 1 1 -86 0"
                />
            </defs>
            <circle
                cx="60"
                cy="60"
                r="55"
                stroke={STROKE}
                strokeWidth="1"
                strokeDasharray="3 5"
                opacity="0.45"
            />
            <text
                fill={STROKE}
                style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10.5px",
                    letterSpacing: "1.9px",
                }}
            >
                <textPath href={`#${id}`} startOffset="0">
                    PORTFOLIO • 2026 • DIGITAL •
                </textPath>
            </text>
            <circle cx="60" cy="60" r="2.5" fill={STROKE} opacity="0.55" />
        </svg>
    );
}

type Variant = "hero" | "seam" | "summary";

/**
 * Bố cục doodle có chủ đích:
 * - hero:    quanh khối Hero (#trang-chu) — không phủ tiêu đề hay ảnh chân dung
 * - seam:    dải chuyển tiếp đi vào khối tối #nhiem-vu
 * - summary: gần tiêu đề #tong-ket
 */
export function StreetDoodles({ variant = "hero" }: { variant?: Variant }) {
    if (variant === "seam") {
        return (
            <div
                aria-hidden
                className="pointer-events-none print:hidden absolute inset-0 hidden xl:block"
            >
                <Spot className="top-[7%] left-[1.5%] rotate-[6deg]">
                    <HatchTicks className="h-5 w-10 opacity-70" />
                </Spot>
                <Spot className="top-[24%] left-[2%] rotate-[-8deg]">
                    <SquiggleArrow className="doodle-wiggle h-12 w-16 opacity-80" />
                </Spot>
                <Spot className="top-[42%] left-[3%]">
                    <SparkleStar className="h-6 w-6 opacity-80" />
                </Spot>
                <Spot className="top-[38%] right-[2%] rotate-[10deg]">
                    <PlusMark className="h-4 w-4 opacity-70" />
                </Spot>
                <Spot className="top-[58%] right-[3%] rotate-[-6deg]">
                    <CrossMark className="h-4 w-4 opacity-60" />
                </Spot>
            </div>
        );
    }

    if (variant === "summary") {
        return (
            <div
                aria-hidden
                className="pointer-events-none print:hidden absolute inset-0 hidden xl:block"
            >
                <Spot className="top-[5%] right-[2.5%]">
                    <CircularStamp id="doodle-stamp-summary" className="h-24 w-24" />
                </Spot>
                <Spot className="top-[9%] left-[2%] rotate-[-10deg]">
                    <SparkleStar className="h-6 w-6" />
                </Spot>
                <Spot className="top-[30%] left-[1.5%] rotate-[8deg]">
                    <HatchTicks className="h-5 w-10" />
                </Spot>
                <Spot className="top-[58%] right-[2%] rotate-[-6deg]">
                    <SquiggleArrow className="doodle-wiggle h-11 w-14" />
                </Spot>
            </div>
        );
    }

    return (
        <div
            aria-hidden
            className="pointer-events-none print:hidden absolute inset-0 hidden lg:block"
        >
            <Spot className="top-2 right-[9%] rotate-[12deg]">
                <SparkleStar className="h-7 w-7" />
            </Spot>
            <Spot className="top-12 left-[5%] rotate-[-8deg]">
                <PlusMark className="h-4 w-4" />
            </Spot>
            <Spot className="top-[30%] left-[8%] rotate-[-6deg]">
                <SquiggleArrow className="doodle-wiggle h-12 w-16" />
            </Spot>
            <Spot className="top-[44%] left-[2%] rotate-[4deg]">
                <HatchTicks className="h-5 w-10" />
            </Spot>
            <Spot className="top-[46%] right-[4%] rotate-[18deg]">
                <CrossMark className="h-4 w-4" />
            </Spot>
            <Spot className="top-[16%] left-[2%]">
                <CircularStamp id="doodle-stamp-hero" className="h-24 w-24" />
            </Spot>
            <Spot className="bottom-[8%] right-[6%] rotate-[-10deg]">
                <SparkleStar className="h-5 w-5" />
            </Spot>
        </div>
    );
}
