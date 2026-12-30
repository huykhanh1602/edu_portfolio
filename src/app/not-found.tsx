import Link from "next/link";
import { ArrowLeft, FileQuestion, Printer } from "lucide-react";

export default function NotFound() {
    return (
        <div className="ivory-dots flex min-h-screen items-center justify-center px-4 pt-24 pb-16 md:pt-28">
            <div className="relative w-full max-w-2xl">
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-flame/15 blur-3xl"
                />

                <div className="relative overflow-hidden rounded-3xl border border-hairline bg-white p-8 text-center shadow-[0_24px_60px_-45px_rgba(23,23,23,0.55)] md:p-12">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-flame/30 bg-flame/10 text-flame">
                        <FileQuestion className="h-7 w-7" strokeWidth={1.75} />
                    </span>

                    <p className="kicker mt-6">Lỗi 404</p>
                    <h1 className="mt-3 text-3xl leading-[1.15] font-bold tracking-tight text-ink md:text-4xl">
                        Không tìm thấy <span className="text-flame">trang này</span>
                    </h1>
                    <p className="print-muted mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">
                        Đường dẫn bạn truy cập có thể đã thay đổi hoặc nhiệm vụ tương ứng chưa được
                        tạo. Hãy quay về trang chủ để xem 6 nhiệm vụ thực hành.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)] ring-1 ring-white/25 ring-inset transition-[background-color,box-shadow,transform] duration-150 hover:bg-flame-strong hover:shadow-[0_8px_24px_-6px_rgba(253,133,58,0.72)] active:scale-[0.98]"
                        >
                            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                            Về trang chủ
                        </Link>
                        <Link
                            href="/print"
                            className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-white/80 px-5 py-2.5 text-sm font-medium text-ink shadow-sm transition-colors duration-150 hover:border-flame hover:bg-white hover:text-flame active:scale-[0.98]"
                        >
                            <Printer className="h-4 w-4 text-flame" strokeWidth={1.75} />
                            Bản in trọn bộ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
