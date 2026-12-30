# Checklist thu thập tài sản — `public/images/`

Tài liệu bàn giao ngắn gọn: **cần xin đúng file nào** và **cần xin chữ gì** từ chủ sở hữu portfolio.
Mọi ảnh nằm phẳng trong `public/images/` và được tham chiếu bằng đường dẫn `/images/<tên-file>` trong `src/data/tasks.ts`.

> Quy ước: chữ thường · gạch ngang `-` · không dấu tiếng Việt · `task<số>-<mô-tả>.png`.
> Nếu chưa có file, website tự hiển thị khung placeholder gọn đẹp — không lỗi giao diện.

## 1. Ảnh chân dung (Hero)

| Tên file     | Kích thước gợi ý                | Cần xin từ chủ portfolio                                                   |
| ------------ | ------------------------------- | -------------------------------------------------------------------------- |
| `avatar.png` | 800 × 1060 px (dọc, tỉ lệ ~3:4) | Ảnh chân dung rõ mặt, nền đơn giản; xác nhận đồng ý công khai ảnh trên web |

## 2. Ảnh minh chứng theo từng bài

| #   | Tên file                     | Nội dung ảnh cần chụp                                         | Thông tin chữ cần xin                                                                   |
| --- | ---------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | `task1-folder-tree.png`      | Cây thư mục học tập thật trên File Explorer / Finder          | Cây thư mục dạng chữ (copy nguyên văn), quy tắc đặt tên tệp, lý do thiết kế             |
| 1   | `task1-cloud-sync.png`       | Cấu trúc đồng bộ trên Google Drive / OneDrive                 | Phương án đặt tên backup, lịch đồng bộ                                                  |
| 2   | `task2-search-operators.png` | Kết quả tìm kiếm dùng `site:`, `filetype:`, `"..."`, `-`      | Chủ đề tìm kiếm, câu truy vấn thật đã dùng, 4 toán tử kèm ví dụ                         |
| 2   | `task2-source-analysis.png`  | Tài liệu học thuật đã chọn lọc                                | Tên nguồn + link, năm xuất bản, đánh giá độ tin cậy (Bảng CRAAP)                        |
| 3   | `task3-prompt-before.png`    | Ảnh phản hồi AI với prompt ban đầu                            | Nguyên văn prompt Before + nhận xét đầu ra + điểm yếu                                   |
| 3   | `task3-prompt-after.png`     | Ảnh phản hồi AI với prompt cải tiến                           | Nguyên văn prompt After + nhận xét đầu ra + yếu tố cải tiến                             |
| 4   | `task4-collab-board.png`     | Bảng phân công / trao đổi nhóm (Trello, Notion, Google Docs…) | Tên thành viên & vai trò, mốc tiến độ, công cụ phối hợp, bài học nhóm                   |
| 5   | `task5-ai-product.png`       | Sản phẩm số cuối cùng tạo cùng AI                             | **ID video YouTube** (hoặc link Drive), link slide/sản phẩm, mô tả quy trình Người – AI |
| 6   | `task6-ai-ethics.png`        | Minh chứng phần đạo đức số / liêm chính học thuật             | 5–7 nguyên tắc cá nhân, bảng thách thức – rủi ro – giải pháp                            |

## 3. Tệp & liên kết ngoài (không phải ảnh)

| Loại              | Nơi khai báo                                           | Cần xin                                                              |
| ----------------- | ------------------------------------------------------ | -------------------------------------------------------------------- |
| Video demo Bài 5  | `mediaEmbeds[kind: youtube]` trong `src/data/tasks.ts` | Link YouTube công khai → thay `[VIDEO_ID]` bằng ID trong `/embed/ID` |
| PDF / slide Bài 5 | `public/files/` hoặc link Drive                        | Tệp PDF báo cáo (tên gợi ý `task5-ai-product.pdf`), link slide       |

## 4. Thông tin text chưa có trên web

Các nội dung sau hiện là placeholder trong `src/data/portfolio.ts` và `src/data/tasks.ts` — cần chủ portfolio cung cấp:

- Họ tên, tên gọi ngắn, 2 ký tự logo, MSSV, ngành, khoa, trường, lớp học phần, mã học phần, học kỳ, giảng viên, email/điện thoại, sở thích.
- Nội dung thật của Bài 4, 5, 6 (hiện là khung mẫu `[Cần cập nhật]`).
- Bản phản tư cá nhân thật cho từng bài và tự đánh giá Rubric.

## 5. Mẹo tối ưu khi xuất PDF

- Dùng ảnh rõ nét (chiều rộng tối thiểu 1200 px cho ảnh chụp màn hình toàn trang).
- Nhấn `Ctrl + P` tại `/print` để xuất **1 file PDF duy nhất** cho toàn bộ portfolio; mỗi bài sẽ tự sang trang mới.
- Chú thích ảnh ngắn gọn ngay bên dưới để dễ theo dõi cả trên web và trong bản in.
