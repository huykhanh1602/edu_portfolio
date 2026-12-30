import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ClipboardList, FileText, ShieldCheck, Star } from "lucide-react";
import {
    futureDirections,
    learningObjectives,
    portfolioPurposes,
    profileInfo,
} from "@/data/portfolio";
import { tasks } from "@/data/tasks";
import { Footer } from "@/components/Footer";
import { PrintButton } from "@/components/PrintButton";
import { ReflectionQuotes } from "@/components/ReflectionQuotes";
import { SectionLink } from "@/components/SectionLink";
import { SummarySections } from "@/components/SummarySections";
import { TaskGallery } from "@/components/TaskGallery";
import { SkillsMarquee } from "@/components/SkillsMarquee";

/** Hồ sơ ngắn gọn — lấy từ dữ liệu portfolio */
const PROFILE_ROWS: { label: string; value: string }[] = [
    { label: "Trường", value: profileInfo.university },
    { label: "Khoa / Viện", value: profileInfo.faculty },
    { label: "Ngành", value: profileInfo.major },
    { label: "Học phần", value: profileInfo.courseName },
    { label: "Học kỳ", value: profileInfo.semester },
    { label: "Giảng viên", value: profileInfo.instructor },
    { label: "Liên hệ", value: profileInfo.email },
];

/** Two vocabulary groups used by TaskGallery: Kỹ năng số & Ứng dụng AI */
const SKILL_GROUPS = 2;

/** Three hand-drawn orange spark strokes */
function SparkStrokes({ className = "" }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 40 40"
            fill="none"
            className={`pointer-events-none print:hidden h-8 w-8 ${className}`}
        >
            <path d="M6 20 L16 20" stroke="#FD853A" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 12 L20 17" stroke="#FD853A" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 28 L20 23" stroke="#FD853A" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

/** Short underline stroke in front of headline line 2 */
function HeadlineSpark() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 48 12"
            fill="none"
            className="pointer-events-none print:hidden hidden h-3 w-10 shrink-0 md:block"
        >
            <path
                d="M2 8 C12 2, 22 10, 34 5"
                stroke="#FD853A"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

/** Small tilted info chips floating beside the orange arch (desktop only) */
function HeroFloatingChips() {
    const chips = [
        {
            label: "06 Nhiệm vụ thực hành",
            icon: ClipboardList,
            position: "top-2 -left-16 -rotate-[6deg]",
        },
        {
            label: "Prompt & AI Ethics",
            icon: ShieldCheck,
            position: "top-[4.25rem] -left-20 rotate-[4deg]",
        },
        {
            label: "Web URL + PDF",
            icon: FileText,
            position: "top-10 -right-16 rotate-[6deg]",
        },
    ];

    return (
        <div
            aria-hidden
            className="pointer-events-none print:hidden absolute inset-0 hidden lg:block"
        >
            {chips.map((chip) => {
                const Icon = chip.icon;
                return (
                    <span
                        key={chip.label}
                        className={`absolute inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-paper/85 px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap text-ink-muted shadow-[0_12px_26px_-20px_rgba(23,23,23,0.65)] backdrop-blur-sm ${chip.position}`}
                    >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-flame" strokeWidth={1.5} />
                        {chip.label}
                    </span>
                );
            })}
        </div>
    );
}

/** Hand-drawn stars, plus marks and short strokes around the hero */
function HeroDoodles() {
    return (
        <div
            aria-hidden
            className="pointer-events-none print:hidden absolute inset-0 hidden lg:block"
        >
            <svg
                viewBox="0 0 32 32"
                fill="none"
                className="absolute top-1 right-[9%] h-7 w-7 rotate-[12deg]"
            >
                <path
                    d="M16 3.5 C17.2 11 19.4 13.6 26.5 15.5 C19.4 17.4 17.2 20 16 27.5 C14.8 20 12.6 17.4 5.5 15.5 C12.6 13.6 14.8 11 16 3.5 Z"
                    stroke="#FD853A"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
            </svg>
            <svg
                viewBox="0 0 24 24"
                fill="none"
                className="absolute top-12 left-[5%] h-4 w-4 rotate-[-8deg]"
            >
                <path d="M12 4 L12 20" stroke="#FD853A" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 12 L20 12" stroke="#FD853A" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <svg
                viewBox="0 0 60 24"
                fill="none"
                className="absolute top-28 left-[9%] h-5 w-14 rotate-[-6deg]"
            >
                <path
                    d="M4 18 C18 8, 30 14, 46 6"
                    stroke="#FD853A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path d="M20 21 L30 17" stroke="#FD853A" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <svg
                viewBox="0 0 40 40"
                fill="none"
                className="absolute top-[46%] right-[4%] h-6 w-6 rotate-[18deg]"
            >
                <path
                    d="M6 26 C14 12, 24 12, 34 22"
                    stroke="#FD853A"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}

/** Hand-drawn stars / rays beside the dark #nhiem-vu heading */
function DarkTitleDoodles() {
    return (
        <div
            aria-hidden
            className="print-deco pointer-events-none print:hidden absolute top-1 left-[calc(100%+16px)] hidden items-center gap-2.5 sm:flex"
        >
            <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 rotate-[10deg]">
                <path
                    d="M16 3.5 C17.2 11 19.4 13.6 26.5 15.5 C19.4 17.4 17.2 20 16 27.5 C14.8 20 12.6 17.4 5.5 15.5 C12.6 13.6 14.8 11 16 3.5 Z"
                    stroke="#FD853A"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
            </svg>
            <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5 -translate-y-2 rotate-[-14deg]">
                <path d="M5 15 L15 13" stroke="#FD853A" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M9 21 L17 18" stroke="#FD853A" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M12 8 L19 11" stroke="#FD853A" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <svg viewBox="0 0 22 22" fill="none" className="h-4 w-4 translate-y-2">
                <path
                    d="M3 12 C7 7, 12 7, 18 11"
                    stroke="#FD853A"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}

/** Thẻ mục tiêu dạng card sáng, đánh số mono màu cam */
function ObjectiveCard({ label, items }: { label: string; items: string[] }) {
    return (
        <div className="h-full rounded-md border border-hairline border-t-2 border-t-flame bg-paper p-6">
            <p className="kicker">{label}</p>
            <ol className="mt-4 space-y-4">
                {items.map((item, index) => (
                    <li key={item} className="flex gap-3.5">
                        <span className="shrink-0 pt-0.5 font-mono text-xs text-flame tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[15px] leading-relaxed text-ink">{item}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default function HomePage() {
    const avatarExists = fs.existsSync(path.join(process.cwd(), "public", profileInfo.avatarPath));

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.status !== "template").length;

    return (
        <>
            {/* ============ SECTION 1 — LIGHT HERO ============ */}
            <section
                id="trang-chu"
                className="ivory-dots relative scroll-mt-28 overflow-hidden pt-28 pb-12 md:pt-32 md:pb-14"
            >
                <div
                    aria-hidden
                    className="pointer-events-none print:hidden absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-flame/10 blur-3xl"
                />
                {/* Two very soft orange glow spots in the hero corners */}
                <div
                    aria-hidden
                    className="pointer-events-none print:hidden absolute -bottom-20 -left-24 h-56 w-56 rounded-full bg-flame/[0.08] blur-3xl"
                />
                <div
                    aria-hidden
                    className="pointer-events-none print:hidden absolute top-1/3 -right-24 h-64 w-64 rounded-full bg-flame/10 blur-3xl"
                />

                <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
                    <HeroDoodles />

                    {/* Greeting pill + sparks */}
                    <div className="flex justify-center">
                        <div className="relative">
                            <span className="inline-flex items-center rounded-full border border-hairline bg-paper-soft px-4 py-1.5 text-sm text-ink-muted shadow-sm">
                                Xin chào!
                            </span>
                            <SparkStrokes className="absolute -top-3 -left-8 rotate-[-20deg]" />
                            <SparkStrokes className="absolute -right-7 -bottom-2 rotate-[150deg] scale-75" />
                        </div>
                    </div>

                    {/* Headline */}
                    <h1 className="mt-6 text-center text-4xl leading-[1.08] font-bold tracking-tight text-ink md:text-6xl">
                        Mình là <span className="text-flame">{profileInfo.shortName},</span>
                        <span className="mt-3 flex items-center justify-center gap-3 text-xl font-semibold tracking-tight text-ink md:text-3xl">
                            <HeadlineSpark />
                            {profileInfo.heroRole}
                        </span>
                    </h1>

                    {/* Three-column hero */}
                    <div className="mt-10 grid items-end gap-10 lg:grid-cols-3">
                        {/* Left: short quote + meta */}
                        <div>
                            <p className="kicker">Mục tiêu học phần</p>
                            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-muted">
                                “{learningObjectives[0]}”
                            </p>
                            <dl className="mt-6 space-y-2.5 border-t border-edge pt-4 text-sm">
                                <div className="flex items-baseline justify-between gap-3">
                                    <dt className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                        Sinh viên
                                    </dt>
                                    <dd className="text-right font-medium text-ink">
                                        {profileInfo.fullName}
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-3">
                                    <dt className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                        MSSV
                                    </dt>
                                    <dd className="text-right font-mono text-ink tabular-nums">
                                        {profileInfo.studentId}
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-3">
                                    <dt className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                        Học kỳ
                                    </dt>
                                    <dd className="text-right text-ink">{profileInfo.semester}</dd>
                                </div>
                            </dl>
                        </div>

                        {/* Center: orange arch + single frosted CTA capsule */}
                        <div className="relative flex justify-center">
                            {/* Concentric hairline rings fading out behind the arch */}
                            <div
                                aria-hidden
                                className="pointer-events-none print:hidden absolute inset-0 flex items-center justify-center"
                            >
                                <span className="h-[30rem] w-[30rem] rounded-full border border-flame/15" />
                                <span className="absolute h-[38rem] w-[38rem] rounded-full border border-dashed border-flame/10" />
                            </div>

                            <div className="relative w-[300px] max-w-full sm:w-[320px]">
                                <HeroFloatingChips />

                                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-gradient-to-b from-arch-soft via-arch to-flame shadow-[0_36px_70px_-40px_rgba(253,133,58,0.95)]">
                                    {avatarExists ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={profileInfo.avatarPath}
                                            alt={`Ảnh chân dung ${profileInfo.fullName}`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-8 text-center">
                                            <span className="font-mono text-5xl font-bold text-white/95">
                                                {profileInfo.initials}
                                            </span>
                                            <span className="max-w-[170px] text-[11px] leading-relaxed text-white/80">
                                                Ảnh chân dung: public{profileInfo.avatarPath}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Một thanh capsule kính duy nhất — không bao giờ rớt dòng */}
                                <div className="absolute inset-x-0 bottom-4 flex justify-center px-2">
                                    <div className="flex flex-nowrap items-center gap-1.5 rounded-full border border-white/30 bg-night/30 p-1.5 whitespace-nowrap shadow-[0_12px_30px_-16px_rgba(0,0,0,0.7)] backdrop-blur-md">
                                        <SectionLink
                                            id="nhiem-vu"
                                            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-flame px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)] ring-1 ring-white/25 ring-inset transition-[background-color,box-shadow,transform] duration-150 hover:bg-flame-strong hover:shadow-[0_8px_24px_-6px_rgba(253,133,58,0.72)] active:scale-[0.98]"
                                        >
                                            Nhiệm vụ
                                            <ArrowUpRight
                                                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                strokeWidth={2}
                                            />
                                        </SectionLink>
                                        <PrintButton
                                            variant="bare"
                                            href="/print"
                                            label="Xuất PDF"
                                            className="shrink-0"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: rating + progress stat */}
                        <div className="flex flex-col items-center lg:items-end">
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        className="h-5 w-5 fill-flame text-flame"
                                        strokeWidth={1.5}
                                    />
                                ))}
                            </div>
                            <p className="mt-4 font-mono text-5xl leading-none font-bold tracking-tight text-ink tabular-nums">
                                {completedTasks}
                                <span className="text-edge">/{totalTasks}</span>
                            </p>
                            <p className="mt-2 text-sm text-ink-muted">Nhiệm vụ hoàn thành</p>
                            <p className="mt-4 max-w-[240px] text-right text-xs leading-relaxed text-ink-muted">
                                {profileInfo.courseName}
                            </p>
                        </div>
                    </div>

                    {/* Scroll cue hướng xuống #thong-tin */}
                    <div className="mt-10 hidden justify-center md:flex print:hidden">
                        <SectionLink
                            id="thong-tin"
                            className="group inline-flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase transition-colors duration-150 hover:text-flame"
                        >
                            Cuộn xuống
                            <ArrowDown
                                className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                                strokeWidth={1.5}
                            />
                        </SectionLink>
                    </div>
                </div>
            </section>

            {/* ============ SECTION 2 — THÔNG TIN ============ */}
            <section
                id="thong-tin"
                className="sand-grid border-y border-hairline scroll-mt-28 pt-14 pb-14 md:pt-20 md:pb-20"
            >
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    {/* Giới thiệu + hồ sơ — khung giấy sắc cạnh, viền trên cam */}
                    <div className="rounded-md border border-hairline border-t-2 border-t-flame bg-paper p-6 md:p-8">
                        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-12">
                            <div>
                                <p className="kicker">Thông tin</p>
                                <h2 className="mt-2 text-3xl leading-[1.12] font-bold tracking-tight text-ink md:text-4xl">
                                    Giới thiệu bản thân &{" "}
                                    <span className="text-flame">Mục tiêu học tập</span>
                                </h2>
                                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted md:text-base">
                                    {profileInfo.bio}
                                </p>

                                <dl className="mt-6 grid grid-cols-3 gap-3">
                                    <div className="rounded-sm border border-hairline bg-paper-soft px-3 py-3 md:px-4">
                                        <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                                            Nhiệm vụ
                                        </dt>
                                        <dd className="mt-1.5 font-mono text-xl leading-none font-bold tracking-tight text-ink tabular-nums md:text-2xl">
                                            {totalTasks}
                                        </dd>
                                        <p className="mt-1.5 text-[11px] text-ink-muted">
                                            bài thực hành
                                        </p>
                                    </div>
                                    <div className="rounded-sm border border-hairline bg-paper-soft px-3 py-3 md:px-4">
                                        <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                                            Nhóm kỹ năng
                                        </dt>
                                        <dd className="mt-1.5 font-mono text-xl leading-none font-bold tracking-tight text-ink tabular-nums md:text-2xl">
                                            {SKILL_GROUPS}
                                        </dd>
                                        <p className="mt-1.5 text-[11px] text-ink-muted">
                                            Kỹ năng số & AI
                                        </p>
                                    </div>
                                    <div className="rounded-sm border border-hairline bg-paper-soft px-3 py-3 md:px-4">
                                        <dt className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                                            Định dạng
                                        </dt>
                                        <dd className="mt-1.5 font-mono text-xl leading-none font-bold tracking-tight text-flame tabular-nums md:text-2xl">
                                            100%
                                        </dd>
                                        <p className="mt-1.5 text-[11px] text-ink-muted">
                                            Web + PDF
                                        </p>
                                    </div>
                                </dl>
                            </div>

                            {/* Hồ sơ — dùng div thay vì aside để không bị ẩn khi in */}
                            <div className="rounded-md border border-hairline border-l-2 border-l-flame bg-paper-soft p-5 md:p-6">
                                <p className="kicker">Hồ sơ</p>
                                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                                    {profileInfo.fullName}
                                </h3>
                                <p className="mt-1 text-sm text-ink-muted">
                                    {profileInfo.heroRole}
                                </p>
                                <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
                                    {PROFILE_ROWS.map((row) => (
                                        <div
                                            key={row.label}
                                            className="flex items-baseline justify-between gap-4 py-2.5"
                                        >
                                            <dt className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                                                {row.label}
                                            </dt>
                                            <dd className="text-right text-sm text-ink">
                                                {row.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </div>

                    {/* Objectives & portfolio purpose */}
                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                        <ObjectiveCard label="Mục tiêu học tập" items={learningObjectives} />
                        <ObjectiveCard label="Mục tiêu Portfolio" items={portfolioPurposes} />
                    </div>

                    {/* Vertical dashed timeline — 1 trục trái trên mobile, 3 cột trên desktop */}
                    <div className="mt-10">
                        <div>
                            <p className="kicker">Định hướng phát triển</p>
                            <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink md:text-2xl">
                                Lộ trình phát triển qua 3 giai đoạn
                            </h3>
                        </div>

                        <ol className="relative mt-7 space-y-8 md:space-y-10">
                            <span
                                aria-hidden
                                className="pointer-events-none print:hidden absolute top-2 bottom-2 left-4 w-px border-l border-dashed border-edge md:left-1/2 md:-translate-x-1/2"
                            />
                            {futureDirections.map((item, index) => {
                                const isFlame = index % 2 === 0;
                                return (
                                    <li
                                        key={item.horizon}
                                        className="relative grid gap-2.5 pl-12 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-start md:gap-8 md:pl-0"
                                    >
                                        <div className="md:pr-2 md:text-right">
                                            <span className="font-mono text-[11px] tracking-[0.12em] text-flame tabular-nums">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <p className="mt-1 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-ink-muted uppercase">
                                                {item.horizon}
                                            </p>
                                        </div>

                                        <div className="absolute top-0.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-edge bg-paper md:relative md:top-0 md:left-auto md:justify-self-center">
                                            <span
                                                aria-hidden
                                                className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                                                    isFlame
                                                        ? "bg-flame shadow-[0_0_0_4px_rgba(253,133,58,0.18)]"
                                                        : "bg-[#1D2939] shadow-[0_0_0_4px_rgba(29,41,57,0.12)]"
                                                }`}
                                            />
                                        </div>

                                        <div>
                                            <h4 className="text-base font-semibold tracking-tight text-ink md:text-lg">
                                                {item.title}
                                            </h4>
                                            <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-ink-muted">
                                                {item.description}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============ SECTION 3 — DARK TASK BLOCK ============ */}
            <section
                id="nhiem-vu"
                className="night-section dark-ribbons relative scroll-mt-28 overflow-hidden rounded-[36px] px-4 pt-14 pb-14 text-night-ink md:rounded-[44px] md:px-6 md:pt-20 md:pb-20"
            >
                {/* Soft orange glows */}
                <div
                    aria-hidden
                    className="pointer-events-none print:hidden absolute -top-16 -right-24 h-80 w-80 rounded-full bg-flame/20 blur-3xl"
                />
                <div
                    aria-hidden
                    className="pointer-events-none print:hidden absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-flame/10 blur-3xl"
                />

                {/* Subtle wave lines */}
                <svg
                    aria-hidden
                    viewBox="0 0 1440 200"
                    preserveAspectRatio="none"
                    className="print-deco pointer-events-none print:hidden absolute inset-x-0 top-24 h-40 w-full opacity-[0.12]"
                >
                    <path
                        d="M0,120 C240,40 480,160 720,90 S1200,20 1440,110"
                        fill="none"
                        stroke="#FD853A"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M0,150 C240,80 480,190 720,130 S1200,60 1440,150"
                        fill="none"
                        stroke="#FD853A"
                        strokeWidth="1"
                    />
                </svg>

                <div className="relative mx-auto max-w-6xl">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div className="relative inline-block">
                            <p className="kicker">Nhiệm vụ</p>
                            <h2 className="mt-2 text-3xl leading-[1.1] font-bold tracking-tight text-night-ink md:text-5xl">
                                Các <span className="text-flame">Nhiệm vụ</span>
                            </h2>
                            <DarkTitleDoodles />
                        </div>
                        <p className="max-w-md text-[15px] leading-relaxed text-night-muted">
                            Sáu nhiệm vụ thực hành được hệ thống theo trình tự: mục tiêu, quy trình
                            thực hiện, minh chứng và bài học rút ra.
                        </p>
                    </div>

                    <TaskGallery />
                </div>

                {/* Dải băng cam tràn hết chiều rộng khối tối (ngoài container max-w-6xl) */}
                <div className="relative -mb-6 md:-mb-8">
                    <SkillsMarquee />
                </div>
            </section>

            {/* ============ SECTION 4 — TỔNG KẾT ============ */}
            <section
                id="tong-ket"
                className="ivory-dots scroll-mt-28 pt-14 pb-16 md:pt-20 md:pb-20"
            >
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="kicker">Tổng kết</p>
                            <h2 className="mt-3 max-w-2xl text-3xl leading-[1.12] font-bold tracking-tight text-ink md:text-4xl">
                                Đúc kết kỹ năng &{" "}
                                <span className="text-flame">Định hướng phát triển</span>
                            </h2>
                        </div>
                        <div className="no-print print:hidden flex shrink-0 flex-wrap items-center gap-2">
                            <Link
                                href="/summary"
                                className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-white/80 px-4 py-2 text-sm font-medium text-ink shadow-sm transition-colors duration-150 hover:border-flame hover:bg-white hover:text-flame active:scale-[0.98]"
                            >
                                Trang Tổng kết
                                <ArrowUpRight className="h-4 w-4 text-flame" strokeWidth={1.75} />
                            </Link>
                            <PrintButton href="/print" label="Xuất PDF toàn bộ" />
                        </div>
                    </div>

                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                        Tổng hợp những năng lực cốt lõi đã tích luỹ qua môn{" "}
                        <strong className="font-semibold text-ink">{profileInfo.courseName}</strong>{" "}
                        tại {profileInfo.university}, kèm bảng tự đánh giá theo tiêu chí rubric và
                        kế hoạch ứng dụng Trí tuệ nhân tạo trong học tập, công việc.
                    </p>

                    {/* Phần "Định hướng phát triển" đã trình bày ở mục Thông tin */}
                    <div className="mt-8">
                        <SummarySections showRoadmap={false} wide />
                    </div>

                    {/* Điểm nhấn phản tư — dark glass trên nền dải sóng */}
                    <div className="mt-8">
                        <ReflectionQuotes />
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
