import Link from "next/link";
import { ArrowUpRight, Printer } from "lucide-react";
import { profileInfo } from "@/data/portfolio";
import { SectionLink } from "@/components/SectionLink";
import type { SectionId } from "@/lib/section-nav";

const QUICK_LINKS: { id: SectionId; label: string }[] = [
    { id: "trang-chu", label: "Trang chủ" },
    { id: "thong-tin", label: "Thông tin" },
    { id: "nhiem-vu", label: "Nhiệm vụ" },
    { id: "tong-ket", label: "Tổng kết" },
];

/** Footer tông tối, bo góc trên đồng bộ với FloatingNav & khối Nhiệm vụ */
export function Footer() {
    return (
        <footer className="night-section dark-ribbons no-print print:hidden relative overflow-hidden rounded-t-[36px] px-4 pt-12 pb-8 text-night-ink md:rounded-t-[44px] md:px-6 md:pt-14">
            <div
                aria-hidden
                className="pointer-events-none print:hidden absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-flame/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-6xl">
                <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                    {/* Logo + tên ngắn */}
                    <div>
                        <SectionLink
                            id="trang-chu"
                            className="group inline-flex items-center gap-2.5"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-flame font-mono text-xs font-bold tracking-tight text-white shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)] ring-1 ring-white/25 ring-inset transition-colors duration-150 group-hover:bg-flame-strong">
                                {profileInfo.initials}
                            </span>
                            <span className="flex flex-col leading-tight">
                                <span className="text-base font-semibold tracking-tight text-night-ink">
                                    {profileInfo.fullName}
                                </span>
                                <span className="mt-0.5 font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">
                                    {profileInfo.studentId}
                                </span>
                            </span>
                        </SectionLink>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-night-muted">
                            {profileInfo.courseName}
                        </p>
                    </div>

                    {/* Link cuộn nhanh + bản in */}
                    <nav
                        aria-label="Liên kết chân trang"
                        className="flex flex-col gap-4 md:items-end"
                    >
                        <ul className="flex flex-wrap gap-x-6 gap-y-2">
                            {QUICK_LINKS.map((item) => (
                                <li key={item.id}>
                                    <SectionLink
                                        id={item.id}
                                        className="text-sm text-night-muted transition-colors duration-150 hover:text-flame"
                                    >
                                        {item.label}
                                    </SectionLink>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/print"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-night-ink transition-colors duration-150 hover:border-flame/60 hover:text-flame active:scale-[0.98]"
                        >
                            <Printer className="h-4 w-4 text-flame" strokeWidth={1.75} />
                            Bản in PDF
                            <ArrowUpRight className="h-3.5 w-3.5 text-flame" strokeWidth={1.75} />
                        </Link>
                    </nav>
                </div>

                <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-night-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {profileInfo.fullName} · Portfolio học phần{" "}
                        {profileInfo.courseName}
                    </p>
                    <p className="font-mono text-[11px] tracking-[0.08em] uppercase">
                        {profileInfo.semester}
                    </p>
                </div>
            </div>
        </footer>
    );
}
