# Hướng dẫn cập nhật giá & nội dung — Web Hà Angel (Thu Hà 1992)

Tất cả thông tin cần sửa (bảng giá, số Zalo, link TikTok, hướng xử lý tình trạng GPLX, quy trình và FAQ) đều nằm gọn trong **một file duy nhất**:

- [config.js](file:///c:/Users/Admin/Documents/INFORMATION%20B%C4%82NG%20L%C3%81I/ha-angel-web/config.js)

## Cách sửa nhanh (mất dưới 2 phút)

1. **Đổi số điện thoại / Zalo / TikTok:** Sửa trong mục `brand` (`phoneRaw`, `phoneDisplay`, `zaloUrl`, `tiktokHandle`, `tiktokUrl`).
2. **Đổi giá thi mới (TP.HCM):** Sửa `price` trong mục `servicesNew`:
   - `xe-may`: `1.400.000đ – 1.800.000đ`
   - `oto-b`: `22.000.000đ`
   - `oto-c`: `24.000.000đ`
3. **Đổi giá cấp lại / tra cứu:** Sửa `price` và `conditions` trong mục `servicesReissue`:
   - `cap-lai-a`: `1.400.000đ`
   - `tra-cuu-so`: `400.000đ`
   - `cap-lai-oto`: `1.500.000đ / bộ`
4. **Sửa hoặc thêm câu hỏi FAQ:** Thêm/sửa một mục `{ q: "...", a: "..." }` trong mảng `faqs`.

## Cấu trúc thư mục

- `index.html` — Trang chính (Editorial Automotive & Legal Trust, mobile-first cho link Bio TikTok)
- `styles.css` — Hệ thống màu Midnight Slate / Deep Navy + Sunset Gold + Ivory Paper
- `config.js` — Dữ liệu bảng giá, liên hệ, chẩn đoán, quy trình & FAQ
- `app.js` — Xử lý tương tác (bộ chẩn đoán GPLX, copy số/tin nhắn, accordion FAQ, toast)
- `assets/thu-ha-portrait.jpg` — Ảnh chân dung Thu Hà đã cắt gọn
- `assets/classic-car-sunset.jpg` — Ảnh xe cổ điển ánh hoàng hôn đã loại bỏ hoàn toàn viền đen & watermark UI

## Cách mở xem thử

Mở trực tiếp file `index.html` bằng trình duyệt (hoặc đẩy toàn bộ thư mục `ha-angel-web` lên Netlify / Vercel / Cloudflare Pages để gắn link vào Bio TikTok `@haangel012`).
