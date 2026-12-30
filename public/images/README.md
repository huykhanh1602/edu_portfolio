# Hướng dẫn đặt tên ảnh minh họa (`public/images/`)

Thư mục này chứa toàn bộ ảnh chụp màn hình và hình minh họa cho các nhiệm vụ trong Digital Portfolio. Khi tham chiếu trong code Next.js, sử dụng đường dẫn bắt đầu bằng `/images/...` (ví dụ: `/images/task1-folder-tree.png`).

## Quy tắc đặt tên chuẩn

```text
task<số_nhiệm_vụ>-<mo-ta-ngan-khong-dau>.<định_dạng>
```

- Sử dụng chữ thường, dấu gạch ngang `-` để phân tách từ.
- Không dùng tiếng Việt có dấu, không dùng khoảng trắng.
- Ưu tiên định dạng `.png` (ảnh chụp giao diện, cây thư mục, kết quả tìm kiếm) hoặc `.jpg` / `.webp` (ảnh nén).

## Danh sách tên file gợi ý

| Nhiệm vụ | Tên file gợi ý | Nội dung minh họa |
| --- | --- | --- |
| **Nhiệm vụ 1** | `task1-folder-tree.png` | Ảnh chụp cây thư mục học tập trên máy tính |
| | `task1-cloud-sync.png` | Ảnh minh họa cấu trúc đồng bộ Google Drive / OneDrive |
| **Nhiệm vụ 2** | `task2-search-operators.png` | Kết quả tìm kiếm sử dụng toán tử `site:`, `filetype:`, `"..."`, `-` |
| | `task2-source-analysis.png` | Minh họa nguồn tài liệu học thuật đã kiểm chứng |
| **Nhiệm vụ 3** | `task3-before-after.png` | So sánh kết quả đầu ra giữa Prompt ban đầu và Prompt cải tiến |
| **Nhiệm vụ 4** | `task4-overview.png` | Ảnh minh họa sản phẩm / kết quả Nhiệm vụ 4 |
| **Nhiệm vụ 5** | `task5-overview.png` | Ảnh minh họa sản phẩm / kết quả Nhiệm vụ 5 |
| **Nhiệm vụ 6** | `task6-overview.png` | Ảnh minh họa sản phẩm / kết quả Nhiệm vụ 6 |

## Mẹo tối ưu khi xuất PDF

- Dùng ảnh rõ nét (chiều rộng tối thiểu 1200px cho ảnh chụp màn hình toàn trang).
- Chú thích ảnh ngắn gọn ngay bên dưới để dễ theo dõi cả trên web và khi in bằng `Ctrl + P`.
