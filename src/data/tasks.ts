export type TaskStatus = "completed" | "in-progress" | "template";

export interface ImageItem {
  src: string;
  alt: string;
  caption: string;
  recommendedName: string;
}

export interface NamingRule {
  pattern: string;
  example: string;
  meaning: string;
}

export interface SearchOperatorRow {
  operator: string;
  syntax: string;
  purpose: string;
  exampleQuery: string;
}

export interface ReliabilityCriterion {
  name: string;
  question: string;
  evaluation: string;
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
  // Task 1 specific
  folderTree?: string;
  namingRules?: NamingRule[];
  designReasons?: { title: string; detail: string }[];
  // Task 2 specific
  searchTopic?: string;
  searchOperators?: SearchOperatorRow[];
  reliabilityCriteria?: ReliabilityCriterion[];
  // Task 3 specific
  promptScenario?: string;
  promptBefore?: PromptComparison;
  promptAfter?: PromptComparison;
  promptKeyImprovements?: string[];
  // Generic template blocks for Tasks 4-6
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
    folderTree: `UET_2026-2027_HK1/
├── 01_NhapMonCongNgheSo_AI/
│   ├── 01_Slide_BaiGiang/
│   │   ├── 2026-09-10_Tuan01_GioiThieu_v1.pdf
│   │   └── 2026-09-17_Tuan02_QuanLyTep_v1.pdf
│   ├── 02_BaiTap_ThucHanh/
│   │   ├── Task01_QuanLyTep/
│   │   ├── Task02_TimKiemThongTin/
│   │   └── Task03_PromptEngineering/
│   ├── 03_TaiLieu_ThamKhao/
│   └── 04_Portfolio_NopBai/
├── 02_CoSoLapTrinh/
├── 03_GiaiTich1/
└── 99_Archive/`,
    namingRules: [
      {
        pattern: "YYYY-MM-DD",
        example: "2026-09-17",
        meaning:
          "Định dạng ngày theo chuẩn ISO 8601 giúp tệp tự động sắp xếp đúng thứ tự thời gian.",
      },
      {
        pattern: "STT_TenThuMuc",
        example: "01_Slide_BaiGiang",
        meaning:
          "Đánh số tiền tố 2 chữ số (01, 02, ..., 99) giữ thứ tự thư mục cố định và trực quan.",
      },
      {
        pattern: "KhongDau_GachDuoi",
        example: "BaoCao_Task01_v1.pdf",
        meaning:
          "Tránh dấu tiếng Việt và khoảng trắng để tương thích tốt với dòng lệnh, Git và hệ thống web.",
      },
      {
        pattern: "_v1 / _v2 / _final",
        example: "Portfolio_VKH_v2.pdf",
        meaning:
          "Quản lý phiên bản rõ ràng, tránh ghi đè mất dữ liệu cũ khi chỉnh sửa.",
      },
    ],
    designReasons: [
      {
        title: "Phân cấp nông, dễ truy cập",
        detail:
          "Giữ độ sâu thư mục ở mức 3–4 tầng để tìm đến bất kỳ tài liệu nào chỉ trong vài cú nhấp chuột.",
      },
      {
        title: "Tách biệt bài giảng và bài làm",
        detail:
          "Tài liệu gốc từ giảng viên và sản phẩm tự làm được tách riêng để tránh chỉnh sửa nhầm hoặc thất lạc khi nộp bài.",
      },
      {
        title: "Sẵn sàng sao lưu & lưu trữ dài hạn",
        detail:
          "Thư mục 99_Archive giúp gom các bản nháp cũ mà không làm rối không gian làm việc hiện tại.",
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
      "Sử dụng thành thạo ít nhất 4 toán tử tìm kiếm nâng cao: site:, filetype:, \"...\", và -.",
      "Thu thập được tài liệu từ các nguồn học thuật, giáo dục hoặc tổ chức uy tín.",
      "Đánh giá khách quan tính chính xác, tính cập nhật và độ tin cậy của nguồn thông tin.",
    ],
    deliverables: ["Bảng toán tử", "Ảnh kết quả tìm kiếm", "Phân tích độ tin cậy"],
    reflection:
      "Việc kết hợp nhiều toán tử giúp giảm đáng kể nhiễu thông tin từ các trang tổng hợp kém chất lượng. Sau bước tìm kiếm, kiểm chứng nguồn gốc và thời điểm xuất bản là bước bắt buộc trước khi trích dẫn.",
    searchTopic:
      "Chủ đề mẫu: Ứng dụng Trí tuệ nhân tạo trong giáo dục đại học (có thể thay bằng chủ đề thực tế của bạn).",
    searchOperators: [
      {
        operator: "site:",
        syntax: "site:edu.vn ...",
        purpose: "Giới hạn kết quả trong một tên miền hoặc loại tổ chức cụ thể.",
        exampleQuery: 'site:vnu.edu.vn "trí tuệ nhân tạo" giáo dục',
      },
      {
        operator: "filetype:",
        syntax: "filetype:pdf ...",
        purpose: "Tìm đúng định dạng tệp như PDF, PPTX, DOCX (bài báo, giáo trình, slide).",
        exampleQuery: 'AI education higher education filetype:pdf',
      },
      {
        operator: '"..."',
        syntax: '"cụm từ chính xác"',
        purpose: "Buộc công cụ tìm kiếm khớp đúng thứ tự và nguyên văn cụm từ.",
        exampleQuery: '"digital portfolio" "rubric" university',
      },
      {
        operator: "-",
        syntax: "-từ_loại_trừ",
        purpose: "Loại bỏ các kết quả chứa từ khóa không mong muốn hoặc gây nhiễu.",
        exampleQuery: '"prompt engineering" guide -course -paid -ads',
      },
    ],
    reliabilityCriteria: [
      {
        name: "Tính cập nhật (Currency)",
        question: "Tài liệu được xuất bản hoặc cập nhật khi nào?",
        evaluation:
          "Ưu tiên nguồn từ 2022 trở lại đây đối với các chủ đề thay đổi nhanh như AI và công nghệ số.",
      },
      {
        name: "Tính liên quan (Relevance)",
        question: "Nội dung có trả lời trực tiếp câu hỏi nghiên cứu không?",
        evaluation:
          "Đọc nhanh phần tóm tắt (abstract) và mục lục trước khi sử dụng để tránh trích dẫn lệch trọng tâm.",
      },
      {
        name: "Thẩm quyền (Authority)",
        question: "Tác giả hoặc tổ chức phát hành có chuyên môn rõ ràng không?",
        evaluation:
          "Ưu tiên tên miền .edu, .gov, .org uy tín, tạp chí khoa học hoặc tài liệu chính thức từ trường đại học.",
      },
      {
        name: "Tính chính xác (Accuracy)",
        question: "Thông tin có dẫn chứng, số liệu và trích dẫn đối chiếu được không?",
        evaluation:
          "Kiểm tra chéo ít nhất 2 nguồn độc lập trước khi đưa số liệu vào báo cáo.",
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
        caption:
          "Hình 2.2: Nguồn tài liệu uy tín được chọn lọc và kiểm chứng độ tin cậy.",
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
    promptScenario:
      "Kịch bản mẫu: Lập kế hoạch ôn tập cuối kỳ môn Nhập môn Công nghệ số và Ứng dụng AI trong 2 tuần.",
    promptBefore: {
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
    promptAfter: {
      label: "After — Prompt cải tiến (Có cấu trúc)",
      prompt: `Bạn là một cố vấn học tập đại học giàu kinh nghiệm.
Bối cảnh: Tôi là sinh viên năm nhất tại UET - VNU, còn đúng 14 ngày trước kỳ thi môn "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo", có thể dành tối đa 90 phút mỗi ngày để ôn tập.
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
    promptKeyImprovements: [
      "Role (Vai trò): Giúp AI chọn đúng giọng văn và góc nhìn sư phạm.",
      "Context (Bối cảnh): Thu hẹp phạm vi theo đối tượng sinh viên năm nhất và thời gian thực tế.",
      "Constraints (Ràng buộc): Tránh câu trả lời quá dài hoặc phi thực tế.",
      "Output Format (Định dạng): Biến văn bản tự do thành bảng hành động cụ thể.",
    ],
    images: [
      {
        src: "/images/task3-before-after.png",
        alt: "Ảnh chụp so sánh kết quả Before và After khi viết Prompt",
        caption:
          "Hình 3.1: So sánh thực tế kết quả phản hồi của AI giữa Prompt ban đầu và Prompt cải tiến.",
        recommendedName: "public/images/task3-before-after.png",
      },
    ],
  },
  {
    id: "4",
    number: 4,
    title: "Nhiệm vụ 4: [Cập nhật tên nhiệm vụ]",
    shortTitle: "Nhiệm vụ 4 (Template)",
    category: "Khung mẫu thực hành",
    status: "template",
    statusLabel: "Template chờ bổ sung",
    summary:
      "Khung mẫu sẵn sàng để bổ sung mục tiêu, quy trình thực hiện, ảnh minh chứng và nhận xét phản tư cho Nhiệm vụ 4.",
    objectives: [
      "Ghi rõ yêu cầu đề bài và mục tiêu cần đạt của Nhiệm vụ 4.",
      "Mô tả từng bước thực hiện và công cụ số/AI đã sử dụng.",
      "Đính kèm sản phẩm hoặc ảnh chụp màn hình minh chứng rõ nét.",
    ],
    deliverables: ["Mô tả yêu cầu", "Ảnh minh chứng", "Nhận xét cá nhân"],
    reflection:
      "Hãy cập nhật lại phần này sau khi hoàn thành Nhiệm vụ 4: bạn học được điều gì mới, gặp khó khăn nào và sẽ cải thiện ra sao?",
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
        src: "/images/task4-overview.png",
        alt: "Ảnh minh họa Nhiệm vụ 4",
        caption:
          "Hình 4.1: Ảnh chụp sản phẩm hoặc minh chứng kết quả của Nhiệm vụ 4.",
        recommendedName: "public/images/task4-overview.png",
      },
    ],
  },
  {
    id: "5",
    number: 5,
    title: "Nhiệm vụ 5: [Cập nhật tên nhiệm vụ]",
    shortTitle: "Nhiệm vụ 5 (Template)",
    category: "Khung mẫu thực hành",
    status: "template",
    statusLabel: "Template chờ bổ sung",
    summary:
      "Khung mẫu sẵn sàng để bổ sung mục tiêu, quy trình thực hiện, ảnh minh chứng và nhận xét phản tư cho Nhiệm vụ 5.",
    objectives: [
      "Ghi rõ yêu cầu đề bài và mục tiêu cần đạt của Nhiệm vụ 5.",
      "Mô tả từng bước thực hiện và công cụ số/AI đã sử dụng.",
      "Đính kèm sản phẩm hoặc ảnh chụp màn hình minh chứng rõ nét.",
    ],
    deliverables: ["Mô tả yêu cầu", "Ảnh minh chứng", "Nhận xét cá nhân"],
    reflection:
      "Hãy cập nhật lại phần này sau khi hoàn thành Nhiệm vụ 5: điều gì mang lại giá trị lớn nhất và có thể áp dụng lại cho môn học khác?",
    templateSections: [
      {
        title: "Bối cảnh & Yêu cầu đề bài",
        placeholder:
          "Nhập tóm tắt yêu cầu của Nhiệm vụ 5 và các tiêu chí chấm điểm cần chú ý tại đây.",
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
        src: "/images/task5-overview.png",
        alt: "Ảnh minh họa Nhiệm vụ 5",
        caption:
          "Hình 5.1: Ảnh chụp sản phẩm hoặc minh chứng kết quả của Nhiệm vụ 5.",
        recommendedName: "public/images/task5-overview.png",
      },
    ],
  },
  {
    id: "6",
    number: 6,
    title: "Nhiệm vụ 6: [Cập nhật tên nhiệm vụ]",
    shortTitle: "Nhiệm vụ 6 (Template)",
    category: "Khung mẫu thực hành",
    status: "template",
    statusLabel: "Template chờ bổ sung",
    summary:
      "Khung mẫu sẵn sàng để bổ sung mục tiêu, quy trình thực hiện, ảnh minh chứng và nhận xét phản tư cho Nhiệm vụ 6.",
    objectives: [
      "Ghi rõ yêu cầu đề bài và mục tiêu cần đạt của Nhiệm vụ 6.",
      "Mô tả từng bước thực hiện và công cụ số/AI đã sử dụng.",
      "Đính kèm sản phẩm hoặc ảnh chụp màn hình minh chứng rõ nét.",
    ],
    deliverables: ["Mô tả yêu cầu", "Ảnh minh chứng", "Nhận xét cá nhân"],
    reflection:
      "Hãy cập nhật lại phần này sau khi hoàn thành Nhiệm vụ 6: kết quả cuối cùng đã đáp ứng mục tiêu ban đầu của môn học như thế nào?",
    templateSections: [
      {
        title: "Bối cảnh & Yêu cầu đề bài",
        placeholder:
          "Nhập tóm tắt yêu cầu của Nhiệm vụ 6 và các tiêu chí chấm điểm cần chú ý tại đây.",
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
        src: "/images/task6-overview.png",
        alt: "Ảnh minh họa Nhiệm vụ 6",
        caption:
          "Hình 6.1: Ảnh chụp sản phẩm hoặc minh chứng kết quả của Nhiệm vụ 6.",
        recommendedName: "public/images/task6-overview.png",
      },
    ],
  },
];

export function getTaskById(id: string): TaskItem | undefined {
  return tasks.find((task) => task.id === id);
}
