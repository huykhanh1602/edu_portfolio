# DESIGN.md — Edu Portfolio Design System (Warm Ivory × Dark Glassmorphism × Warm Orange)

> Lấy cảm hứng cấu trúc từ mẫu _JCREA / Product Designer Portfolio_: **Hero sáng tối giản → Khối nội dung tối dạng glass bo tròn lớn → dải băng cam chuyển tiếp**.

## 1. Triết lý thiết kế (Core Vibe)

- **Nhịp Sáng – Tối xen kẽ (Light ↔ Dark Rhythm):**
    - **Warm Ivory Canvas** (`#F8F6F2` / `#F0ECE4`) cho **Hero** và **vùng đọc chi tiết bài tập** — trắng ngà ấm, êm mắt nhưng vẫn giữ độ tương phản chữ cao và in PDF sạch.
    - **Dark Section** (`#171717` / `#141416`) cho **Floating Navbar**, **khối 6 Nhiệm vụ**, **khối phản tư** và **Footer** — tạo điểm nhấn "sang", tách biệt rõ với vùng đọc.
    - **Texture có kiểm soát:** `.ivory-dots` (chấm bi siêu mờ trên nền ngà) cho Hero & Tổng kết; `.sand-grid` (nền cát ấm `#EFEAE0` + lưới drafting 32px siêu mờ) riêng cho `#thong-tin` để tạo nhịp sáng–sáng có đường kẻ hairline chuyển tiếp ở đầu/cuối section; `.dark-ribbons` (dải sóng chéo ánh cam cực dịu + radial glow) cho khối tối. Tất cả tự tắt trong `@media print`.
    - Chuyển tiếp bằng bo góc lớn: `rounded-t-[36px] md:rounded-t-[44px]`.
- **Glassmorphism có kiểm soát:** chỉ dùng cho thẻ trên nền tối (`bg-white/[0.06] backdrop-blur-md border border-white/15`). KHÔNG bao giờ dùng glass trên nền sáng (mất tương phản).
- **Anti-Slop (Tránh tuyệt đối):**
    - KHÔNG gradient tím-xanh kiểu AI, KHÔNG neon glow, KHÔNG `shadow-2xl` dày.
    - KHÔNG lạm dụng khối 3D / hiệu ứng rối mắt trong trang đọc bài — trang `/tasks/[id]` phải tĩnh lặng, dễ đọc và in ra rõ.
    - KHÔNG nhồi chữ: vùng đọc giới hạn `max-w-3xl`; đoạn văn `text-[15px] md:text-base leading-relaxed`.
    - Glow cam chỉ ở mức "mờ cực nhẹ" (`blur-3xl` + opacity ≤ 20%), luôn `pointer-events-none`.
- **Phân cấp thông tin:** kích thước chữ + độ đậm + hairline `1px` thay vì tô màu tràn lan.

## 2. Token màu (Color Tokens)

### Warm Ivory Canvas (Hero & vùng đọc)

| Token        | Giá trị   | Dùng cho                                                                     |
| ------------ | --------- | ---------------------------------------------------------------------------- |
| `paper`      | `#F8F6F2` | Nền chính trắng ngà ấm, khung giới thiệu `#thong-tin`, nền preview trong thẻ |
| `paper-soft` | `#F0ECE4` | Thẻ hồ sơ, thẻ thống kê, khối code, placeholder                              |
| `sand`       | `#EFEAE0` | Nền riêng của mục `#thong-tin` (`.sand-grid`, lưới 32px)                     |
| `ink`        | `#171717` | Chữ chính                                                                    |
| `ink-muted`  | `#52525B` | Chữ phụ, caption                                                             |
| `hairline`   | `#E2DDD2` | Border 1px mềm trên nền ngà                                                  |
| `edge`       | `#D8D1C4` | Viền nút phụ / đường timeline rõ hơn hairline                                |

### Dark Section (Navbar & khối Nhiệm vụ)

| Token           | Giá trị                                                   | Dùng cho                              |
| --------------- | --------------------------------------------------------- | ------------------------------------- |
| `night`         | `#171717`                                                 | Nền section tối, nền pill navbar      |
| `night-deep`    | `#141416`                                                 | Nền phụ / vùng chìm                   |
| `night-ink`     | `#F4F4F5`                                                 | Chữ chính trên nền tối                |
| `night-muted`   | `#A1A1AA`                                                 | Chữ phụ trên nền tối                  |
| `glass-dark`    | `bg-white/[0.06] backdrop-blur-md border border-white/15` | Thẻ Bento/Nhiệm vụ, thẻ phản tư       |
| `.dark-ribbons` | Dải sóng chéo cam dịu + 2 radial glow                     | Nền `#nhiem-vu`, khối phản tư, footer |

### Accent

| Token          | Giá trị               | Dùng cho                                                                |
| -------------- | --------------------- | ----------------------------------------------------------------------- |
| `flame`        | `#FD853A`             | Primary accent (Warm Orange): CTA, số thứ tự, active pill, tiêu đề nhấn |
| `flame-strong` | `#F97316`             | Hover / active của CTA                                                  |
| `arch`         | `#FEB273` → `#FDBA74` | Vòm bán nguyệt Hero (gradient cam nhạt)                                 |
| `success`      | `#22C55E` / `#4ADE80` | **Chỉ** badge hoàn thành                                                |

- Glow cam: `bg-flame/20 blur-3xl` (tối đa 1–2 mảng/section, `aria-hidden`, `print:hidden`).

## 3. Typography (tiếng Việt sắc nét)

- **UI & Body:** `Plus Jakarta Sans` (`400 / 500 / 600 / 700`, subsets `vietnamese, latin`) → fallback `Be Vietnam Pro`.
- **Kỹ thuật (cây thư mục, toán tử tìm kiếm, prompt, số thứ tự):** `JetBrains Mono`.
- **Phân cấp:**
    - `H1` Hero: `text-4xl md:text-6xl font-bold tracking-tight leading-[1.08]`
    - `H1` trang chi tiết: `text-3xl md:text-5xl font-bold leading-[1.15]`
    - `H2` Section: `text-2xl md:text-4xl font-semibold tracking-tight`
    - `Body`: `text-[15px] md:text-base leading-relaxed`
    - `Kicker / Label`: `text-xs font-mono uppercase tracking-[0.12em]` (cam trên nền sáng, `#FD853A` trên nền tối)
    - Mọi con số động (tiến độ, thứ tự) dùng `tabular-nums`.

## 4. Signature UI

1. **Floating Pill Navbar:** thanh `rounded-full` nền `#171717`, nổi phía trên (`fixed top-4`, `max-w-5xl mx-auto`), gồm link `Trang chủ / Giới thiệu / Nhiệm vụ / Tổng kết`, **logo cá nhân ở chính giữa** (vòng tròn cam chứa `profileInfo.initials` + `profileInfo.shortName`), nút `In` bên phải trỏ tới `/print`. Active state là thanh cam trượt bằng `layoutId="active-pill"`. Mobile: pill gọn + menu xổ bằng `AnimatePresence`.
2. **Hero vòm cam:** pill `"Xin chào!"` + 3 nét tia cam vẽ tay (SVG stroke), headline 2 dòng (`profileInfo.shortName,` tô cam + `profileInfo.heroRole`), bố cục 3 cột: trích dẫn ngắn (trái) — **vòm bán nguyệt cam `rounded-t-full`** (giữa, avatar `profileInfo.avatarPath` hoặc chip `profileInfo.initials`) — 5 sao cam + số lớn `X/6` (phải). Cụm **2 nút glassmorphism đè lên đáy vòm**: `Xem 6 Nhiệm vụ ↗` (nền cam) + `Xuất PDF` (trỏ `/print`). Nền Hero dùng `.ivory-dots`. **Trang trí cân đối (toàn bộ `pointer-events-none print:hidden`):** 2 vòng đồng tâm hairline `border-flame/15` + vòng nét đứt phía sau vòm, 2 đốm sáng cam rất dịu ở góc, 3 chip nhỏ xoay nghiêng (`06 Nhiệm vụ thực hành`, `Prompt & AI Ethics`, `Web URL + PDF`, chỉ `hidden lg:block`), 4 nét vẽ tay (sao 4 cánh, dấu `+`, nét gạch) quanh headline và cuối Hero có **scroll cue** `Cuộn xuống ↓` (`hidden md:flex`) cuộn tới `#thong-tin`.
3. **Dark Rounded Section (`#nhiem-vu`):** nền `.dark-ribbons` bo `rounded-[36px] md:rounded-[44px]`, có đường sóng SVG mảnh, glow cam mờ và **cụm 3 nét vẽ tay** (ngôi sao 4 cạnh, tia sáng, cung cong) cạnh tiêu đề khối; tất cả `pointer-events-none print:hidden`.
4. **Capsule Filter:** nhóm nút `rounded-full` (_Tất cả / Kỹ năng số / Ứng dụng AI_), active trượt bằng `layoutId`; chuyển danh sách mượt. Phía dưới lưới có **dải chỉ báo** (pill cam dài cho bộ lọc đang bật + chấm tròn trắng mờ cho các bộ lọc còn lại).
5. **Thẻ Nhiệm vụ Glassmorphism:** `rounded-3xl`, số mono `01`..`06` màu cam, tiêu đề, hairline `border-white/10`, tóm tắt ngắn, `TaskStatusBadge`. Nửa dưới có **khung preview xếp lớp**: 2 tab mờ nhỏ phía sau + card preview màu ngà `#F8F6F2` chứa số lớn, tag nhóm (AI / Kỹ năng số), category và mini-skeleton riêng cho từng bài. Góc dưới phải là **nút tròn tối `↗`** với `ring-4 ring-night` tạo cảm giác khuyết góc; hover đổi cam `#FD853A`, xoay nhẹ icon và glow mềm. Hover thẻ sáng viền `flame/60` + nâng `y: -3`.
6. **Skills Marquee:** dải băng cam nghiêng nhẹ (`-rotate-1`) chạy tên các kỹ năng số, dừng khi hover hoặc `prefers-reduced-motion`.
7. **Khối nội dung bài tập (nền sáng):** card trắng `rounded-3xl` viền `hairline` trong cột đọc `max-w-3xl` — `codeBlocks` (mono + `CopyButton`), `tables` (bảng responsive), `promptComparison` (toggle Before/After), `mediaEmbeds` (`aspect-video` YouTube, link PDF/slide), `principles` (thẻ đánh số `01`..`07`).
8. **Image Lightbox:** bấm ảnh minh chứng → modal `framer-motion` (nền `bg-black/85`, đóng bằng `X`, click nền hoặc `Escape`), luôn `print:hidden`; nếu file ảnh chưa có thì hiển thị placeholder dashed.
9. **Khối Giới thiệu & Hồ sơ (`#thong-tin`):** cả mục nằm trên nền cát `.sand-grid` (`#EFEAE0` + lưới drafting 32px) có đường hairline chuyển tiếp trên/dưới. Phong cách **editorial sắc cạnh:** khung giới thiệu `rounded-md border border-hairline border-t-2 border-t-flame bg-paper`; 3 số liệu (`6 Nhiệm vụ`, `2 Nhóm kỹ năng`, `100% Web + PDF`) là 3 thẻ nhỏ `rounded-sm bg-paper-soft`; card hồ sơ `rounded-md bg-paper-soft border-l-2 border-l-flame`; 2 `ObjectiveCard` `rounded-md bg-paper border-t-2 border-t-flame`. Không dùng `rounded-2xl/3xl` hay shadow trong mục này.
10. **Timeline Định hướng phát triển:** đường dọc `border-dashed` ở giữa trên desktop (3 cột: mốc thời gian trái — node tròn giữa — tiêu đề/mô tả phải), node xen kẽ cam `#FD853A` và đen `#1D2939` có vòng viền nét đứt ngoài; mobile dồn về một trục trái.
11. **Khối Phản tư (`ReflectionQuotes`):** 2–3 thẻ dark glass `rounded-3xl` trên nền `.dark-ribbons`, dấu ngoặc kép `”` lớn mờ góc phải trên, cụm sao cam tự đánh giá độ tự tin và avatar chữ cái `profileInfo.initials`.
12. **Nút bấm xúc giác:** nút chính cam có `shadow-[0_6px_20px_-6px_rgba(253,133,58,0.55)]`, `ring-1 ring-inset ring-white/25`, hover sáng lên + icon `↗` nhích chéo; nút phụ trên nền ngà dùng `bg-white/80`, viền `edge` `#D8D1C4`, `shadow-sm`, hover đổi viền cam.

## 5. Bố cục

- **Trang chủ (`/`):** Hero sáng (nền `.ivory-dots`) → Thông tin (nền `.sand-grid` cát ấm `#EFEAE0`, khung giấy `rounded-md` + timeline dọc) → Section Nhiệm vụ tối (`.dark-ribbons`, bo góc lớn) chứa: tiêu đề + doodle, capsule filter, lưới `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5` 6 thẻ glass, dải chỉ báo, marquee → Tổng kết (`.ivory-dots`) gồm skills, bảng rubric và khối phản tư dark glass → Footer tối (`.dark-ribbons`).
- **Nhịp dọc:** padding section sáng `pt-14 pb-14 md:pt-20 md:pb-20`; khối tối `pt-14 pb-14 md:pt-20 md:pb-20`; khoảng cách header → nội dung `mt-6`–`mt-8` để trang liền mạch, dày dặn hơn.
- **Chi tiết Bài tập (`/tasks/[id]`):** header tối bo `rounded-3xl` (số bài + category + trạng thái + tiêu đề + tóm tắt) → **vùng đọc sáng `max-w-3xl mx-auto`** với card trắng viền hairline, kết thúc bằng thanh **Bài trước / Bài tiếp theo**.
- **Tổng kết (`/summary`):** cùng công thức: header tối → card trắng cho kỹ năng, bảng tự đánh giá, định hướng.
- **Bản in trọn bộ (`/print`):** 1 trang liên tục (bìa + mục lục → Bài 1..6 → Tổng kết), mỗi bài bắt đầu trang mới bằng `.page-break` (`break-before: page`) để `Ctrl + P` ra **1 file PDF duy nhất**; thanh banner trên cùng `print:hidden` (quay lại `/`, nút `Xuất PDF / In (A4)`).
- **Bo góc:** section tối `36–44px`, card lớn `rounded-3xl` (24px), card con `rounded-2xl`, nút/badge `rounded-full`; **riêng `#thong-tin` dùng phong cách editorial sắc cạnh** — khung/card `rounded-md` (6px), thẻ số liệu & tag `rounded-sm` (4px), nhấn bằng thanh viền cam `border-t-2`/`border-l-2` thay vì bo tròn lớn.
- **Padding:** card chuẩn `p-6`; khoảng cách lưới `gap-5`.

## 6. Animation (`framer-motion`)

- **Easing chuẩn:** `[0.22, 1, 0.36, 1]`.
- **Entrance:** fade-up `opacity: 0, y: 12 → opacity: 1, y: 0`, `duration: 0.45`, stagger `0.05s` giữa các thẻ.
- **Hover thẻ:** nhấc `y: -3` + đổi viền `transition-colors duration-200`.
- **Active pill/filter:** `layoutId` + `type: "spring"` (`stiffness: 420, damping: 34`) để thanh active trượt mượt.
- **Tactile:** nút nhấn `active:scale-[0.98]`.
- **Tiến độ:** dùng `transform: scaleX(...)` + `transform-origin: left` (không animate `width`).
- **`prefers-reduced-motion`:** bọc toàn cục bằng `<MotionConfig reducedMotion="user">`; marquee/keyframes phải tắt khi hệ thống bật giảm chuyển động.

## 7. Print (`@media print`)

- Nền ép về **trắng tinh `#FFFFFF`**, chữ `#111827`, border `#E5E7EB`, accent cam đậm `#C2410C` (tiết kiệm mực).
- **Tắt texture:** `.ivory-dots`, `.sand-grid` và `.dark-ribbons` bị ép `background-image: none !important; background-color: transparent !important;` để bản in sạch, không tốn mực.
- **Chuyển cả khối dark section sang nền trắng:** mọi `.night-section` và phần tử con bị ép `background: transparent`, `color: #111827`, `box-shadow: none`, tắt `backdrop-blur`.
- Ẩn navbar, mobile menu, nút in, nút copy, filter, marquee, glow, preview xếp lớp, dải chỉ báo và mọi SVG trang trí (`print:hidden` / `.no-print` / `.print-deco`).
- **Bắt buộc:** `opacity: 1 !important; transform: none !important;` cho mọi phần tử motion (`[data-motion]`) để card không bị mờ/lệch/mất khi in.
- `break-inside: avoid` cho `section, article, figure, table, tr, pre, img` và `.print-card`.
- Ảnh minh chứng: `max-width: 100%`, `height: auto`, giữ nguyên độ nét.
