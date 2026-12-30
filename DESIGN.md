# DESIGN.md — Edu Portfolio Design System (Swiss Editorial × Tokyo Night)

## 1. Triết lý thiết kế (Core Vibe)

- **Thể loại:** Academic Editorial × Bento Grid (lấy cảm hứng từ Linear, Notion & sách giáo khoa số hiện đại).
- **Tránh tuyệt đối (Anti-Slop):**
    - KHÔNG dùng gradient tím-xanh lòe loẹt làm nền chữ hay nút bấm.
    - KHÔNG dùng shadow quá dày hoặc bo góc quá tròn (pill quá mức).
    - KHÔNG nhồi nhét quá nhiều chữ trong 1 dòng (giới hạn `max-w-3xl` cho vùng đọc bài).
- **Nhịp điệu thị giác:** Sạch, nhiều khoảng thở (`whitespace`), phân cấp thông tin bằng kích thước chữ + độ đậm + đường kẻ mảnh (`1px`).

## 2. Bảng màu (Color Tokens — Tokyo Night EdTech)

- **Canvas (Nền trang):** `#0B0D14`
- **Surface (Thẻ Bento / Card):** `#131622`
- **Surface Hover:** `#1A1F30`
- **Border mảnh (Hairline):** `#23293E` (Active: `#7AA2F7/50`)
- **Primary Accent (Công nghệ / Điều hướng):** `#7AA2F7` (Tokyo Blue)
- **Success Accent (Tiến độ / Hoàn thành):** `#9ECE6A` (Tokyo Green)
- **AI / Creative Accent (Bài 3, 5, 6):** `#BB9AF7` (Soft Violet)
- **Text Primary:** `#E4E8F5`
- **Text Muted:** `#94A0BD`
- **Print Mode (`@media print`):** Tự động chuyển toàn bộ nền về `#FFFFFF`, chữ về `#111827`, border `#E5E7EB`, ẩn sidebar/nút bấm.

## 3. Hệ thống Typography

- **Font UI & Nội dung:** `Be Vietnam Pro` (hoặc `Plus Jakarta Sans`) — hỗ trợ dấu tiếng Việt sắc nét.
- **Font kỹ thuật (Code / Prompt / Toán tử tìm kiếm):** `JetBrains Mono`.
- **Phân cấp:**
    - `H1` (Hero / Tên trang): `text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]`
    - `H2` (Section): `text-xl md:text-2xl font-semibold tracking-tight`
    - `Body`: `text-[15px] md:text-base leading-relaxed text-[#CBD5E1]`
    - `Kicker / Label`: `text-xs font-mono uppercase tracking-[0.12em] text-[#7AA2F7]`

## 4. Quy tắc Bố cục & Card (Bento Grid)

- **Bo góc:** Card lớn `rounded-2xl` (16px), Card con/nút `rounded-xl` (12px), Badge `rounded-md` (6px).
- **Padding:** Card chuẩn `p-6`, khoảng cách giữa các ô grid `gap-4` hoặc `gap-5`.
- **Trang chủ (`/`):**
    - Bento Hero: 2 cột (trái: thông tin SV + mục tiêu; phải: thẻ Tiến độ `6/6 Nhiệm vụ` + nút xuất PDF).
    - Grid 6 Nhiệm vụ: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, mỗi thẻ có số thứ tự `01`..`06` dạng mono, tiêu đề, tag nhóm (Cơ bản / AI), và trạng thái.
- **Trang Chi tiết Bài tập (`/tasks/[id]`):**
    - Header gọn: Breadcrumb + Kicker bài học + Tiêu đề + Mục tiêu bài.
    - Nội dung dạng Single Reading Column (`max-w-3xl`) để dễ đọc và in PDF không vỡ khung.

## 5. Animation & Micro-interactions (Framer Motion)

- **Easing chuẩn:** `[0.22, 1, 0.36, 1]`.
- **Entrance:** Staggered fade-up nhẹ (`opacity: 0, y: 12 -> opacity: 1, y: 0`), duration `0.45s`, delay giữa các thẻ `0.05s`.
- **Hover Card:** Nâng nhẹ `y: -2px` + đổi màu border mượt (`transition-colors duration-200`).
- **Active Nav Pill:** Dùng `layoutId="active-nav"` để thanh highlight trượt theo tab đang chọn.
- **Tôn trọng `prefers-reduced-motion`:** Tắt chuyển động khi hệ thống bật giảm chuyển động.
