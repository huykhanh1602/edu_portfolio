import Link from "next/link";
import { ArrowLeft, FileQuestion, Printer } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-paper px-4 pt-24 pb-16 md:pt-28">
            <div className="relative w-full max-w-2xl">
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-flame/15 blur-3xl"
                />

                <div className="relative overflow-hidden rounded-3xl border border-hairline bg-white p-8 text-center md:p-12">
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
                            className="inline-flex items-center gap-1.5 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-flame-strong active:scale-[0.98]"
                        >
                            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                            Về trang chủ
                        </Link>
                        <Link
                            href="/print"
                            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-flame hover:text-flame active:scale-[0.98]"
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
