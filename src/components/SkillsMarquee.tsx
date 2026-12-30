const SKILLS = [
    "Quản lý tệp & thư mục",
    "Tìm kiếm học thuật nâng cao",
    "Prompt Engineering",
    "Kiểm chứng thông tin",
    "Đạo đức số & liêm chính",
    "Ứng dụng AI có trách nhiệm",
];

export function SkillsMarquee() {
    const items = [...SKILLS, ...SKILLS];

    return (
        <div
            aria-hidden
            className="marquee-wrap print:hidden relative -mx-4 mt-14 w-[calc(100%+2rem)] -rotate-[1.5deg] overflow-hidden border-y border-flame/30 bg-flame py-3.5 md:-mx-6 md:w-[calc(100%+3rem)]"
        >
            <div className="marquee-track">
                {items.map((item, index) => (
                    <span
                        key={`${item}-${index}`}
                        className="flex items-center gap-8 pr-8 font-mono text-xs tracking-[0.12em] whitespace-nowrap text-white uppercase md:text-sm"
                    >
                        {item}
                        <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                    </span>
                ))}
            </div>
        </div>
    );
}
