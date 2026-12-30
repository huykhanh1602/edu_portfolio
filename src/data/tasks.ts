/**
 * Dữ liệu 6 nhiệm vụ thực hành.
 * Toàn bộ nội dung dưới đây là KHUNG MẪU — các chỗ cần thay bằng nội dung thật
 * được đánh dấu "[Cần cập nhật]" hoặc "[Bản nháp]".
 */

export type TaskStatus = "completed" | "in-progress" | "template";

export interface ImageItem {
    src: string;
    alt: string;
    caption: string;
    recommendedName: string;
}

/** Khối mã monospace: cây thư mục, câu truy vấn, mẫu prompt/text */
export interface CodeBlock {
    id: string;
    title: string;
    note?: string;
    /** text | query | prompt */
    language?: string;
    code: string;
}

/** Bảng so sánh / đánh giá / phân công — render responsive, an toàn khi in */
export interface TableBlock {
    id: string;
    title: string;
    note?: string;
    columns: string[];
    rows: string[][];
    caption?: string;
}

/** So sánh Before/After cho Bài 3 */
export interface PromptComparisonBlock {
    scenario?: string;
    before: PromptComparison;
    after: PromptComparison;
    improvements?: string[];
}

export type MediaKind = "youtube" | "pdf" | "slides" | "link";

/** Nhúng video, tài liệu PDF, slide hoặc sản phẩm ngoài */
export interface MediaEmbed {
    id: string;
    kind: MediaKind;
    title: string;
    /** Dán URL thật vào đây (YouTube dạng /embed/ID). Giữ [...] nếu chưa có. */
    url: string;
    note?: string;
}

export interface Principle {
    title: string;
    detail: string;
}

/** Lưới thẻ nguyên tắc đánh số (Bài 6) */
export interface PrinciplesBlock {
    title: string;
    note?: string;
    items: Principle[];
}

export interface PromptComparison {
    label: string;
    prompt: string;
    outputSummary: string;
    issuesOrStrengths: string[];
}

export interface TaskItem {
    id: string;
    number: number;
    title: string;
    shortTitle: string;
    category: string;
    status: TaskStatus;
    statusLabel: string;
    summary: string;
    objectives: string[];
    deliverables: string[];
    reflection: string;
    images: ImageItem[];

    /* ---- Khối nội dung chuyên biệt (Rubric Mức 4) ---- */
    codeBlocks?: CodeBlock[];
    tables?: TableBlock[];
    promptComparison?: PromptComparisonBlock;
    mediaEmbeds?: MediaEmbed[];
    principles?: PrinciplesBlock;

    /* ---- Khung mẫu cho phần chưa viết ---- */
    templateSections?: {
        title: string;
        placeholder: string;
    }[];
}

export const tasks: TaskItem[] = [
    {
        id: "1",
        number: 1,
        title: "Nhiệm vụ 1: Quản lý tệp và thư mục",
        shortTitle: "Quản lý tệp & thư mục",
        category: "Tổ chức dữ liệu số",
        status: "in-progress",
        statusLabel: "Sẵn sàng bổ sung ảnh",
        summary:
            "Thiết kế cây thư mục học tập khoa học trên máy tính/đám mây, áp dụng quy tắc đặt tên tệp nhất quán để tối ưu hóa tốc độ tìm kiếm và sao lưu.",
        objectives: [
            "Xây dựng cấu trúc thư mục phân cấp rõ ràng theo học kỳ, môn học và loại tài liệu.",
            "Định nghĩa quy tắc đặt tên tệp dễ đọc, sắp xếp tự động theo thời gian và không gây lỗi ký tự.",
            "Giải thích hợp lý lý do thiết kế cấu trúc và phương án đồng bộ đám mây.",
        ],
        deliverables: ["Cây thư mục", "Quy tắc đặt tên", "Lý do thiết kế"],
        reflection:
            "Một cấu trúc thư mục tốt giúp giảm thời gian tìm tài liệu trước mỗi kỳ thi, hạn chế tình trạng lưu trùng phiên bản (final_v2_real) và thuận tiện khi chia sẻ hoặc đồng bộ hóa lên cloud.",
        codeBlocks: [
            {
                id: "folder-tree",
                title: "Cây thư mục học tập đề xuất",
                language: "text",
                note: "[Bản nháp] Thay bằng cây thư mục thật đang dùng trên máy/cloud của bạn.",
                code: `[HOC_KY]_[NAM_HOC]/
├── 01_[MonHoc]_NhapMonCongNgheSo_AI/
│   ├── 01_Slide_BaiGiang/
│   │   ├── 2026-09-10_Tuan01_GioiThieu_v1.pdf
│   │   └── 2026-09-17_Tuan02_QuanLyTep_v1.pdf
│   ├── 02_BaiTap_ThucHanh/
│   │   ├── Task01_QuanLyTep/
│   │   ├── Task02_TimKiemThongTin/
│   │   └── Task03_PromptEngineering/
│   ├── 03_TaiLieu_ThamKhao/
│   └── 04_Portfolio_NopBai/
├── 02_[MonHoc_2]/
├── 03_[MonHoc_3]/
└── 99_Archive/`,
            },
        ],
        tables: [
            {
                id: "naming-rules",
                title: "Quy tắc đặt tên tệp và thư mục",
                columns: ["Mẫu quy tắc", "Ví dụ", "Ý nghĩa"],
                rows: [
                    [
                        "YYYY-MM-DD",
                        "2026-09-17",
                        "Định dạng ngày theo chuẩn ISO 8601 giúp tệp tự động sắp xếp đúng thứ tự thời gian.",
                    ],
                    [
                        "STT_TenThuMuc",
                        "01_Slide_BaiGiang",
                        "Đánh số tiền tố 2 chữ số (01, 02, ..., 99) giữ thứ tự thư mục cố định và trực quan.",
                    ],
                    [
                        "KhongDau_GachDuoi",
                        "BaoCao_Task01_v1.pdf",
                        "Tránh dấu tiếng Việt và khoảng trắng để tương thích tốt với dòng lệnh, Git và hệ thống web.",
                    ],
                    [
                        "_v1 / _v2 / _final",
                        "Portfolio_v2.pdf",
                        "Quản lý phiên bản rõ ràng, tránh ghi đè mất dữ liệu cũ khi chỉnh sửa.",
                    ],
                ],
            },
        ],
        principles: {
            title: "Lý do thiết kế cấu trúc",
            note: "[Bản nháp] Có thể bổ sung thêm lý do theo trải nghiệm thực tế của bạn.",
            items: [
                {
                    title: "Phân cấp nông, dễ truy cập",
                    detail: "Giữ độ sâu thư mục ở mức 3–4 tầng để tìm đến bất kỳ tài liệu nào chỉ trong vài cú nhấp chuột.",
                },
                {
                    title: "Tách biệt bài giảng và bài làm",
                    detail: "Tài liệu gốc từ giảng viên và sản phẩm tự làm được tách riêng để tránh chỉnh sửa nhầm hoặc thất lạc khi nộp bài.",
                },
                {
                    title: "Sẵn sàng sao lưu & lưu trữ dài hạn",
                    detail: "Thư mục 99_Archive giúp gom các bản nháp cũ mà không làm rối không gian làm việc hiện tại.",
                },
            ],
        },
        images: [
            {
                src: "/images/task1-folder-tree.png",
                alt: "Ảnh chụp cây thư mục học tập trên máy tính",
                caption:
                    "Hình 1.1: Ảnh chụp cấu trúc cây thư mục thực tế trên File Explorer / Finder.",
                recommendedName: "public/images/task1-folder-tree.png",
            },
            {
                src: "/images/task1-cloud-sync.png",
                alt: "Ảnh chụp cấu trúc thư mục đồng bộ đám mây",
                caption:
                    "Hình 1.2: Minh họa cấu trúc đồng bộ và sao lưu trên Google Drive / OneDrive.",
                recommendedName: "public/images/task1-cloud-sync.png",
            },
        ],
    },
    {
        id: "2",
        number: 2,
        title: "Nhiệm vụ 2: Tìm kiếm & đánh giá thông tin",
        shortTitle: "Tìm kiếm & đánh giá",
        category: "Khai thác thông tin số",
        status: "in-progress",
        statusLabel: "Sẵn sàng bổ sung ảnh",
        summary:
            "Áp dụng các toán tử tìm kiếm nâng cao để thu hẹp kết quả chính xác và đánh giá độ tin cậy của nguồn thông tin theo bộ tiêu chí học thuật.",
        objectives: [
            'Sử dụng thành thạo ít nhất 4 toán tử tìm kiếm nâng cao: site:, filetype:, "...", và -.',
            "Thu thập được tài liệu từ các nguồn học thuật, giáo dục hoặc tổ chức uy tín.",
            "Đánh giá khách quan tính chính xác, tính cập nhật và độ tin cậy của nguồn thông tin.",
        ],
        deliverables: ["Bảng toán tử", "Ảnh kết quả tìm kiếm", "Phân tích độ tin cậy"],
        reflection:
            "Việc kết hợp nhiều toán tử giúp giảm đáng kể nhiễu thông tin từ các trang tổng hợp kém chất lượng. Sau bước tìm kiếm, kiểm chứng nguồn gốc và thời điểm xuất bản là bước bắt buộc trước khi trích dẫn.",
        tables: [
            {
                id: "search-operators",
                title: "Bảng toán tử tìm kiếm nâng cao",
                note: "[Cần cập nhật] Chủ đề tìm kiếm thật của bạn: …",
                columns: ["Toán tử", "Cú pháp", "Mục đích", "Ví dụ truy vấn"],
                rows: [
                    [
                        "site:",
                        "site:edu.vn ...",
                        "Giới hạn kết quả trong một tên miền hoặc loại tổ chức cụ thể.",
                        'site:vnu.edu.vn "trí tuệ nhân tạo" giáo dục',
                    ],
                    [
                        "filetype:",
                        "filetype:pdf ...",
                        "Tìm đúng định dạng tệp như PDF, PPTX, DOCX (bài báo, giáo trình, slide).",
                        "AI education higher education filetype:pdf",
                    ],
                    [
                        '"..."',
                        '"cụm từ chính xác"',
                        "Buộc công cụ tìm kiếm khớp đúng thứ tự và nguyên văn cụm từ.",
                        '"digital portfolio" "rubric" university',
                    ],
                    [
                        "-",
                        "-từ_loại_trừ",
                        "Loại bỏ các kết quả chứa từ khóa không mong muốn hoặc gây nhiễu.",
                        '"prompt engineering" guide -course -paid -ads',
                    ],
                ],
                caption: "Bảng 2.1: Bốn toán tử nâng cao và ví dụ truy vấn áp dụng cho chủ đề mẫu.",
            },
            {
                id: "reliability-criteria",
                title: "Đánh giá độ tin cậy nguồn thông tin",
                note: "[Bản nháp] Bổ sung tên nguồn cụ thể bạn đã kiểm chứng và chọn dùng.",
                columns: ["Tiêu chí", "Câu hỏi kiểm tra", "Cách đánh giá"],
                rows: [
                    [
                        "Tính cập nhật (Currency)",
                        "Tài liệu được xuất bản hoặc cập nhật khi nào?",
                        "Ưu tiên nguồn từ 2022 trở lại đây đối với các chủ đề thay đổi nhanh như AI và công nghệ số.",
                    ],
                    [
                        "Tính liên quan (Relevance)",
                        "Nội dung có trả lời trực tiếp câu hỏi nghiên cứu không?",
                        "Đọc nhanh phần tóm tắt (abstract) và mục lục trước khi sử dụng để tránh trích dẫn lệch trọng tâm.",
                    ],
                    [
                        "Thẩm quyền (Authority)",
                        "Tác giả hoặc tổ chức phát hành có chuyên môn rõ ràng không?",
                        "Ưu tiên tên miền .edu, .gov, .org uy tín, tạp chí khoa học hoặc tài liệu chính thức từ trường đại học.",
                    ],
                    [
                        "Tính chính xác (Accuracy)",
                        "Thông tin có dẫn chứng, số liệu và trích dẫn đối chiếu được không?",
                        "Kiểm tra chéo ít nhất 2 nguồn độc lập trước khi đưa số liệu vào báo cáo.",
                    ],
                ],
                caption: "Bảng 2.2: Bộ 4 tiêu chí CRAAP rút gọn dùng để sàng lọc nguồn tin.",
            },
        ],
        codeBlocks: [
            {
                id: "query-pack",
                title: "Bộ truy vấn mẫu dùng lại",
                language: "query",
                note: "[Bản nháp] Thay chủ đề trong ngoặc kép bằng chủ đề bạn thực sự tìm.",
                code: `# 1. Tài liệu học thuật trên tên miền giáo dục
site:edu.vn "trí tuệ nhân tạo" giáo dục filetype:pdf

# 2. Cụm từ chính xác + loại trừ kết quả thương mại
"prompt engineering" "rubric" -course -paid -ads

# 3. Báo cáo từ tổ chức uy tín
site:oecd.org OR site:unesco.org "AI in education" filetype:pdf

# 4. Giới hạn thời gian cập nhật gần đây
"AI literacy" higher education filetype:pdf -"sponsored"`,
            },
        ],
        images: [
            {
                src: "/images/task2-search-operators.png",
                alt: "Ảnh chụp kết quả tìm kiếm với toán tử nâng cao",
                caption:
                    "Hình 2.1: Kết quả tìm kiếm trên Google khi kết hợp toán tử site:, filetype:, dấu ngoặc kép và dấu trừ.",
                recommendedName: "public/images/task2-search-operators.png",
            },
            {
                src: "/images/task2-source-analysis.png",
                alt: "Ảnh minh họa tài liệu học thuật đã kiểm chứng",
                caption: "Hình 2.2: Nguồn tài liệu uy tín được chọn lọc và kiểm chứng độ tin cậy.",
                recommendedName: "public/images/task2-source-analysis.png",
            },
        ],
    },
    {
        id: "3",
        number: 3,
        title: "Nhiệm vụ 3: Viết Prompt (Prompt Engineering)",
        shortTitle: "Viết Prompt (AI)",
        category: "Ứng dụng Trí tuệ nhân tạo",
        status: "in-progress",
        statusLabel: "Sẵn sàng bổ sung ảnh",
        summary:
            "Thực hành cải tiến câu lệnh (Before/After) bằng cách bổ sung vai trò, bối cảnh, ràng buộc và định dạng đầu ra để nhận được phản hồi chính xác và hữu ích hơn.",
        objectives: [
            "Nhận diện điểm yếu của prompt ngắn gọn, thiếu ngữ cảnh (Before).",
            "Áp dụng khung viết prompt chuẩn: Role – Context – Task – Constraints – Format (After).",
            "So sánh và đánh giá sự khác biệt về chất lượng đầu ra giữa hai phiên bản.",
        ],
        deliverables: ["So sánh Before/After", "Phân tích cải tiến", "Ảnh kết quả AI"],
        reflection:
            "Chất lượng câu trả lời của AI phụ thuộc trực tiếp vào độ rõ ràng của yêu cầu đầu vào. Chỉ cần mô tả rõ đối tượng người đọc, giới hạn độ dài và cấu trúc mong muốn, kết quả sẽ sát thực tế hơn rất nhiều.",
        promptComparison: {
            scenario:
                "[Bản nháp] Kịch bản mẫu: Lập kế hoạch ôn tập cuối kỳ môn Nhập môn Công nghệ số và Ứng dụng AI trong 2 tuần.",
            before: {
                label: "Before — Prompt ban đầu (Mơ hồ)",
                prompt: "Lập giúp tôi kế hoạch ôn tập môn Nhập môn Công nghệ số và AI.",
                outputSummary:
                    "AI trả về một danh sách gợi ý chung chung, không rõ thời lượng học mỗi ngày, không phân bổ theo từng chủ đề trọng tâm và không có hình thức tự kiểm tra.",
                issuesOrStrengths: [
                    "Thiếu bối cảnh: không nói rõ trình độ hiện tại và thời gian ôn tập (2 tuần).",
                    "Thiếu ràng buộc: không giới hạn số giờ học/ngày.",
                    "Thiếu định dạng: không yêu cầu trình bày dạng bảng dễ theo dõi.",
                ],
            },
            after: {
                label: "After — Prompt cải tiến (Có cấu trúc)",
                prompt: `Bạn là một cố vấn học tập đại học giàu kinh nghiệm.
Bối cảnh: Tôi là sinh viên năm nhất, còn đúng 14 ngày trước kỳ thi môn "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo", có thể dành tối đa 90 phút mỗi ngày để ôn tập.
Nhiệm vụ: Hãy xây dựng lộ trình ôn tập 14 ngày bao gồm 4 mảng chính: (1) Quản lý tệp & dữ liệu số, (2) Tìm kiếm & đánh giá thông tin, (3) Prompt Engineering, (4) Đạo đức số & liêm chính học thuật.
Ràng buộc: Đảm bảo 3 ngày cuối dành cho luyện đề và tổng hợp lỗi sai; tránh lý thuyết dàn trải.
Định dạng đầu ra: Trình bày dưới dạng bảng gồm 4 cột (Ngày | Chủ đề | Hoạt động cụ thể | Tiêu chí hoàn thành).`,
                outputSummary:
                    "AI tạo ra bảng kế hoạch 14 ngày chi tiết, cân đối thời lượng 90 phút/ngày, bám sát 4 nhóm kiến thức và có tiêu chí tự đánh giá rõ ràng cho từng buổi học.",
                issuesOrStrengths: [
                    "Gán vai trò rõ ràng (cố vấn học tập đại học).",
                    "Nêu cụ thể bối cảnh, thời hạn (14 ngày) và giới hạn (90 phút/ngày).",
                    "Chỉ định định dạng bảng 4 cột để áp dụng ngay vào thực tế.",
                ],
            },
            improvements: [
                "Role (Vai trò): Giúp AI chọn đúng giọng văn và góc nhìn sư phạm.",
                "Context (Bối cảnh): Thu hẹp phạm vi theo đối tượng sinh viên năm nhất và thời gian thực tế.",
                "Constraints (Ràng buộc): Tránh câu trả lời quá dài hoặc phi thực tế.",
                "Output Format (Định dạng): Biến văn bản tự do thành bảng hành động cụ thể.",
            ],
        },
        images: [
            {
                src: "/images/task3-prompt-before.png",
                alt: "Ảnh chụp phản hồi của AI với prompt ban đầu (Before)",
                caption:
                    "Hình 3.1: Phản hồi của AI với prompt ban đầu — nội dung chung chung, thiếu cấu trúc.",
                recommendedName: "public/images/task3-prompt-before.png",
            },
            {
                src: "/images/task3-prompt-after.png",
                alt: "Ảnh chụp phản hồi của AI với prompt cải tiến (After)",
                caption:
                    "Hình 3.2: Phản hồi của AI với prompt cải tiến — bảng kế hoạch chi tiết, có tiêu chí hoàn thành.",
                recommendedName: "public/images/task3-prompt-after.png",
            },
        ],
    },
    {
        id: "4",
        number: 4,
        title: "Nhiệm vụ 4: [Cập nhật tên nhiệm vụ]",
        shortTitle: "Nhiệm vụ 4 (Template)",
        category: "Làm việc nhóm số",
        status: "template",
        statusLabel: "Template chờ bổ sung",
        summary:
            "Khung mẫu cho nhiệm vụ làm việc nhóm trực tuyến: phân công tiến độ, minh chứng phối hợp và bài học về cộng tác số. [Cần cập nhật nội dung thật]",
        objectives: [
            "Ghi rõ yêu cầu đề bài và mục tiêu cần đạt của Nhiệm vụ 4.",
            "Mô tả từng bước thực hiện và công cụ số/AI đã sử dụng để phối hợp nhóm.",
            "Đính kèm sản phẩm hoặc ảnh chụp màn hình minh chứng rõ nét.",
        ],
        deliverables: ["Bảng phân công", "Ảnh minh chứng", "Nhận xét cá nhân"],
        reflection:
            "[Cần cập nhật] Sau khi hoàn thành Nhiệm vụ 4: bạn học được gì về phối hợp nhóm trực tuyến, khó khăn nào và sẽ cải thiện ra sao?",
        tables: [
            {
                id: "team-plan",
                title: "Phân công & tiến độ nhóm",
                note: "[Cần cập nhật] Thay tên thành viên, công việc và mốc thời gian thật của nhóm.",
                columns: [
                    "Thành viên",
                    "Công việc phụ trách",
                    "Công cụ phối hợp",
                    "Hạn hoàn thành",
                    "Trạng thái",
                ],
                rows: [
                    [
                        "[Thành viên A]",
                        "[Công việc 1]",
                        "Trello / Google Docs",
                        "[dd/mm]",
                        "Hoàn thành",
                    ],
                    [
                        "[Thành viên B]",
                        "[Công việc 2]",
                        "Discord / Zalo",
                        "[dd/mm]",
                        "Đang thực hiện",
                    ],
                    ["[Thành viên C]", "[Công việc 3]", "Google Meet", "[dd/mm]", "Chờ duyệt"],
                ],
                caption: "Bảng 4.1: Kế hoạch phân công minh họa (dữ liệu mẫu).",
            },
        ],
        templateSections: [
            {
                title: "Bối cảnh & Yêu cầu đề bài",
                placeholder:
                    "Nhập tóm tắt yêu cầu của Nhiệm vụ 4 và các tiêu chí chấm điểm cần chú ý tại đây.",
            },
            {
                title: "Quy trình thực hiện & Công cụ sử dụng",
                placeholder:
                    "Liệt kê các bước thực hiện theo trình tự (Bước 1, Bước 2, ...) và các công cụ đã áp dụng.",
            },
            {
                title: "Kết quả đạt được & Kiểm chứng",
                placeholder:
                    "Mô tả kết quả chính, cách bạn kiểm tra độ chính xác hoặc chất lượng sản phẩm đầu ra.",
            },
        ],
        images: [
            {
                src: "/images/task4-collab-board.png",
                alt: "Ảnh chụp bảng điều phối công việc nhóm",
                caption:
                    "Hình 4.1: Bảng phân công và trao đổi nhóm trên công cụ cộng tác trực tuyến.",
                recommendedName: "public/images/task4-collab-board.png",
            },
        ],
    },
    {
        id: "5",
        number: 5,
        title: "Nhiệm vụ 5: [Cập nhật tên nhiệm vụ]",
        shortTitle: "Nhiệm vụ 5 (Template)",
        category: "Sáng tạo với AI",
        status: "template",
        statusLabel: "Template chờ bổ sung",
        summary:
            "Khung mẫu cho nhiệm vụ sáng tạo sản phẩm số cùng AI: nhúng video demo, liên kết sản phẩm và mô tả quy trình tạo sinh. [Cần cập nhật nội dung thật]",
        objectives: [
            "Ghi rõ yêu cầu đề bài và mục tiêu cần đạt của Nhiệm vụ 5.",
            "Mô tả quy trình phối hợp giữa người và AI để tạo ra sản phẩm cuối.",
            "Đính kèm sản phẩm/video minh chứng rõ nét, có thể truy cập công khai.",
        ],
        deliverables: ["Video demo", "Liên kết sản phẩm", "Mô tả quy trình"],
        reflection:
            "[Cần cập nhật] Điều gì mang lại giá trị lớn nhất khi làm việc cùng AI ở Nhiệm vụ 5 và có thể áp dụng lại cho môn học khác?",
        mediaEmbeds: [
            {
                id: "video-demo",
                kind: "youtube",
                title: "Video demo sản phẩm (YouTube)",
                url: "https://www.youtube.com/embed/[VIDEO_ID]",
                note: "[Cần cập nhật] Thay [VIDEO_ID] bằng ID video YouTube của bạn.",
            },
            {
                id: "product-file",
                kind: "pdf",
                title: "Tệp sản phẩm / báo cáo (PDF)",
                url: "/files/task5-ai-product.pdf",
                note: "[Cần cập nhật] Đặt file thật vào public/files/ hoặc dán link Google Drive ở đây.",
            },
            {
                id: "slides-demo",
                kind: "slides",
                title: "Slide thuyết trình sản phẩm",
                url: "[LINK_SLIDE]",
                note: "[Cần cập nhật] Dán link slide công khai (Google Slides / Canva).",
            },
        ],
        templateSections: [
            {
                title: "Bối cảnh & Yêu cầu đề bài",
                placeholder:
                    "Nhập tóm tắt yêu cầu của Nhiệm vụ 5 và các tiêu chí chấm điểm cần chú ý tại đây.",
            },
            {
                title: "Quy trình phối hợp Người – AI",
                placeholder:
                    "Mô tả các bước: ý tưởng, prompt đã dùng, phần AI tạo, phần bạn biên tập lại.",
            },
        ],
        images: [
            {
                src: "/images/task5-ai-product.png",
                alt: "Ảnh chụp sản phẩm số tạo cùng AI",
                caption: "Hình 5.1: Ảnh chụp sản phẩm hoàn chỉnh của Nhiệm vụ 5.",
                recommendedName: "public/images/task5-ai-product.png",
            },
        ],
    },
    {
        id: "6",
        number: 6,
        title: "Nhiệm vụ 6: [Cập nhật tên nhiệm vụ]",
        shortTitle: "Nhiệm vụ 6 (Template)",
        category: "Đạo đức & liêm chính số",
        status: "template",
        statusLabel: "Template chờ bổ sung",
        summary:
            "Khung mẫu cho nhiệm vụ bàn về sử dụng AI có trách nhiệm: bộ nguyên tắc cá nhân và bảng phân tích thách thức – giải pháp. [Cần cập nhật nội dung thật]",
        objectives: [
            "Nhận diện các rủi ro đạo đức khi sử dụng AI trong học thuật và công việc.",
            "Xây dựng bộ nguyên tắc cá nhân khi dùng AI, diễn đạt ngắn gọn và có thể áp dụng ngay.",
            "Đề xuất giải pháp cụ thể cho từng thách thức đã nêu.",
        ],
        deliverables: ["Bộ nguyên tắc", "Bảng thách thức & giải pháp", "Ảnh minh chứng"],
        reflection:
            "[Cần cập nhật] Sau Nhiệm vụ 6: kết quả cuối cùng đã đáp ứng mục tiêu ban đầu của môn học như thế nào?",
        principles: {
            title: "Bộ nguyên tắc sử dụng AI có trách nhiệm",
            note: "[Bản nháp] Rút gọn còn 5–7 nguyên tắc phù hợp với cách bạn thực sự làm việc.",
            items: [
                {
                    title: "Minh bạch nguồn hỗ trợ",
                    detail: "Luôn ghi rõ phần nào có sự hỗ trợ của AI, dùng công cụ nào và ở bước nào của quy trình.",
                },
                {
                    title: "Kiểm chứng trước khi tin",
                    detail: "Mọi số liệu, trích dẫn hoặc khẳng định do AI tạo ra đều phải đối chiếu với nguồn gốc đáng tin cậy.",
                },
                {
                    title: "Tư duy trước, AI sau",
                    detail: "Tự hình thành khung lập luận và phác thảo ý tưởng trước, chỉ dùng AI để mở rộng hoặc phản biện.",
                },
                {
                    title: "Không nộp sản phẩm sao chép",
                    detail: "Sản phẩm cuối phải phản ánh năng lực của người học, không phải bản sao nguyên văn đầu ra của AI.",
                },
                {
                    title: "Bảo vệ dữ liệu cá nhân",
                    detail: "Không đưa thông tin riêng tư của bản thân, bạn học hoặc giảng viên vào các công cụ AI công khai.",
                },
                {
                    title: "Chịu trách nhiệm cuối cùng",
                    detail: "Người học là người chịu trách nhiệm về nội dung đã nộp; AI chỉ là công cụ hỗ trợ tư duy.",
                },
            ],
        },
        tables: [
            {
                id: "ethics-solutions",
                title: "Thách thức đạo đức & Giải pháp",
                note: "[Cần cập nhật] Bổ sung ví dụ thực tế bạn từng gặp hoặc quan sát được.",
                columns: ["Thách thức", "Rủi ro nếu bỏ qua", "Giải pháp áp dụng"],
                rows: [
                    [
                        "AI trả lời sai nhưng rất tự tin",
                        "Đưa thông tin sai vào bài nộp, mất điểm liêm chính học thuật.",
                        "Yêu cầu AI nêu nguồn, kiểm chứng chéo tối thiểu 2 nguồn độc lập.",
                    ],
                    [
                        "Sao chép đầu ra của AI",
                        "Mất kỹ năng tư duy, vi phạm quy định học thuật của môn học.",
                        "Dùng AI như phản biện giả định, viết lại hoàn toàn bằng văn phong cá nhân.",
                    ],
                    [
                        "Lộ dữ liệu cá nhân khi dùng công cụ công khai",
                        "Rủi ro về quyền riêng tư cho bản thân và người khác.",
                        "Ẩn danh hóa dữ liệu, chỉ dùng công cụ có chính sách bảo mật rõ ràng.",
                    ],
                    [
                        "Phụ thuộc quá mức vào AI",
                        "Giảm khả năng giải quyết vấn đề độc lập khi thi hoặc làm việc thật.",
                        "Giới hạn thời gian dùng AI, buộc bản thân tự làm phần nền tảng trước.",
                    ],
                ],
                caption: "Bảng 6.1: Ma trận thách thức – rủi ro – giải pháp (dữ liệu mẫu).",
            },
        ],
        images: [
            {
                src: "/images/task6-ai-ethics.png",
                alt: "Ảnh minh chứng nhiệm vụ đạo đức AI",
                caption:
                    "Hình 6.1: Minh chứng cho nội dung đạo đức số & liêm chính học thuật của Nhiệm vụ 6.",
                recommendedName: "public/images/task6-ai-ethics.png",
            },
        ],
    },
];

export function getTaskById(id: string): TaskItem | undefined {
    return tasks.find((task) => task.id === id);
}
