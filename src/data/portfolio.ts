/**
 * Thông tin chủ sở hữu portfolio.
 * TODO: Thay toàn bộ giá trị trong dấu [...] bằng thông tin thật trước khi nộp bài.
 * Mọi chữ hiển thị trên UI (tên, logo, trường, ngành, avatar, liên hệ) đều lấy từ đây.
 */

export interface ProfileInfo {
    /** Họ và tên đầy đủ — TODO: thay thông tin thật */
    fullName: string;
    /** Tên gọi ngắn hiển thị cạnh logo trên navbar — TODO: thay thông tin thật */
    shortName: string;
    /** 2 ký tự hiển thị trong logo tròn — TODO: thay thông tin thật */
    initials: string;
    studentId: string;
    university: string;
    faculty: string;
    major: string;
    courseName: string;
    courseCode: string;
    semester: string;
    classSection: string;
    instructor: string;
    email: string;
    phone: string;
    /** Dòng giới thiệu ngắn dưới headline Hero — TODO: thay thông tin thật */
    heroRole: string;
    /** Đường dẫn ảnh chân dung trong public/images — TODO: đặt file ảnh thật */
    avatarPath: string;
    bio: string;
    /** Tiêu đề & mô tả SEO — TODO: cá nhân hóa nếu cần */
    siteTitle: string;
    siteDescription: string;
}

export const profileInfo: ProfileInfo = {
    fullName: "[Họ và tên]",
    shortName: "[Họ tên]",
    initials: "SV",
    studentId: "[MSSV]",
    university: "[Tên trường đại học]",
    faculty: "[Khoa / Viện]",
    major: "[Ngành học]",
    courseName: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
    courseCode: "[Mã học phần]",
    semester: "[Học kỳ, Năm học]",
    classSection: "[Lớp học phần]",
    instructor: "[Tên giảng viên]",
    email: "[email@truong.edu.vn]",
    phone: "[Số điện thoại (nếu cần)]",
    heroRole: "[Ngành học] • [Trường]",
    avatarPath: "/images/avatar.png",
    bio: "Sinh viên đang theo học học phần này. Đây là không gian lưu trữ có hệ thống các sản phẩm thực hành, quy trình tư duy số và kinh nghiệm ứng dụng Trí tuệ nhân tạo một cách chủ động, có trách nhiệm trong suốt học phần.",
    siteTitle: "Portfolio môn học — [Họ và tên]",
    siteDescription:
        "Portfolio môn học Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo: 6 nhiệm vụ thực hành về quản lý dữ liệu số, tìm kiếm học thuật nâng cao và viết Prompt có cấu trúc.",
};

/** Sở thích / mối quan tâm cá nhân — TODO: thay thông tin thật */
export const interests: string[] = ["[Sở thích 1]", "[Sở thích 2]", "[Sở thích 3]"];

export const learningObjectives: string[] = [
    "Làm chủ kỹ năng tổ chức dữ liệu, quản lý tệp và thư mục khoa học trên môi trường số và đám mây.",
    "Nâng cao năng lực tìm kiếm học thuật bằng toán tử nâng cao, kiểm chứng nguồn tin và đánh giá độ tin cậy.",
    "Xây dựng tư duy viết Prompt (Prompt Engineering) có cấu trúc để khai thác AI hiệu quả, chính xác.",
    "Rèn luyện đạo đức số, liêm chính học thuật và khả năng phản biện trước thông tin do AI tạo ra.",
];

export const portfolioPurposes: string[] = [
    "Hệ thống hóa toàn bộ 6 nhiệm vụ thực hành theo trình tự rõ ràng, dễ tra cứu và đánh giá.",
    "Thể hiện quá trình cải tiến tư duy (Before/After), lý do thiết kế và bài học rút ra ở mỗi bài tập.",
    "Hỗ trợ trình bày trực tuyến (Web URL) lẫn xuất bản PDF chuẩn chỉnh phục vụ nộp bài và lưu trữ lâu dài.",
    "Tạo nền tảng hồ sơ năng lực số cá nhân để tiếp tục mở rộng trong các học phần chuyên ngành tiếp theo.",
];

export interface SkillItem {
    title: string;
    level: string;
    description: string;
}

export const summarySkills: SkillItem[] = [
    {
        title: "Quản lý dữ liệu & không gian số",
        level: "Thành thạo",
        description:
            "Thiết lập cấu trúc thư mục phân cấp hợp lý, áp dụng quy tắc đặt tên nhất quán để dễ tìm kiếm và sao lưu.",
    },
    {
        title: "Tìm kiếm & đánh giá thông tin",
        level: "Khá - Tốt",
        description:
            "Kết hợp linh hoạt các toán tử tìm kiếm nâng cao (site:, filetype:, ngoặc kép, loại trừ) và sàng lọc nguồn tin uy tín.",
    },
    {
        title: "Thiết kế Prompt có cấu trúc",
        level: "Khá - Tốt",
        description:
            "Biết xác định vai trò, bối cảnh, nhiệm vụ, ràng buộc và định dạng đầu ra để tối ưu chất lượng phản hồi từ AI.",
    },
    {
        title: "Tư duy phản biện & liêm chính số",
        level: "Đang phát triển",
        description:
            "Luôn kiểm chứng thông tin, minh bạch nguồn trích dẫn và sử dụng AI như công cụ hỗ trợ tư duy thay vì sao chép.",
    },
];

export interface SelfAssessmentRow {
    criterion: string;
    target: string;
    currentStatus: string;
    evidence: string;
}

export const selfAssessmentRows: SelfAssessmentRow[] = [
    {
        criterion: "Cấu trúc & điều hướng Portfolio",
        target: "Rõ ràng, nhất quán, hỗ trợ cả Desktop/Mobile và PDF",
        currentStatus: "Đạt",
        evidence: "Floating Pill Navbar, Mobile Menu và CSS @media print chuẩn",
    },
    {
        criterion: "Hoàn thành 6 nhiệm vụ thực hành",
        target: "Đầy đủ minh chứng, giải thích quy trình và bài học",
        currentStatus: "Đang hoàn thiện",
        evidence: "Khung mẫu chi tiết cho 6 nhiệm vụ tại /tasks/1 – /tasks/6",
    },
    {
        criterion: "Chất lượng phân tích & phản tư",
        target: "Có so sánh Before/After và lập luận rõ ràng",
        currentStatus: "Đạt (mẫu chuẩn)",
        evidence: "Bảng toán tử, phân tích độ tin cậy, thẻ so sánh Prompt",
    },
    {
        criterion: "Trình bày & khả năng xuất PDF",
        target: "Dễ đọc, không cắt ngang card/ảnh khi nhấn Ctrl + P",
        currentStatus: "Đạt",
        evidence: "Trang /print xuất trọn bộ 1 file PDF, break-inside: avoid",
    },
];

export const futureDirections: {
    horizon: string;
    title: string;
    description: string;
}[] = [
    {
        horizon: "Ngắn hạn (Học kỳ tiếp theo)",
        title: "Chuẩn hóa quy trình học tập cá nhân với AI",
        description:
            "Xây dựng kho prompt mẫu phục vụ đọc hiểu tài liệu tiếng Anh, tóm tắt bài giảng, lập kế hoạch ôn tập và tự kiểm tra kiến thức.",
    },
    {
        horizon: "Trung hạn (1 – 2 năm tới)",
        title: "Kết hợp công nghệ số vào dự án chuyên ngành",
        description:
            "Nâng cao kỹ năng làm việc với Git, tài liệu kỹ thuật, tự động hóa tác vụ lặp lại và kiểm chứng kết quả AI trong đồ án nhóm.",
    },
    {
        horizon: "Dài hạn (Định hướng nghề nghiệp)",
        title: "Làm chủ AI có trách nhiệm và tư duy hệ thống",
        description:
            "Duy trì thói quen học tập suốt đời, cập nhật các công cụ AI mới đồng thời đặt trọng tâm vào tư duy nền tảng, đạo đức số và bảo mật dữ liệu.",
    },
];
