# 🔄 CHU TRÌNH TỰ ĐỘNG HÓA PHÁT TRIỂN LIÊN TỤC (AUTO-DEV CYCLE)
**Dự án**: Thế Giới Dành Riêng Cho Khánh Ngân (`d:\Dally\tỏ tình\`)  
**Trạng thái hiện tại**: `RUNNING` (Tiếp tục tự động từ Cycle 9 — ngày 02/12/2026)

---

## ⚙️ Quy Trình Tự Động Hoàn Toàn (Chỉ 2 Lệnh: `khởi động` / `tạm dừng`)
- **`khởi động`** (hoặc `tiếp tục`): Đặt trạng thái `RUNNING` và kích hoạt **Cron Tự Động** (`*/3 * * * *`) — hệ thống tự chạy nối tiếp các chu kỳ mà **không cần người dùng gõ lại "tiếp tục"**.
- **`tạm dừng`**: Đặt trạng thái `PAUSED` và hủy ngay Cron đang chạy.

Mỗi chu kỳ tự động thực hiện 5 bước:

1. **[Research]** Dùng `browser` subagent / `search_web` thu thập 2–3 mẫu UI/UX hoặc ý tưởng mới từ các nguồn công khai (GitHub Topics, UIverse, CodePen, Dribbble).
2. **[Plan]** Chọn 1–2 nâng cấp giá trị nhất phù hợp với nguyên tắc **100% Chạm & Tự Động** + quy tắc trong `.agents/AGENTS.md`.
3. **[Build]** Cập nhật `index.html`, `unified-spaces.css`, `unified-spaces.js` (tách module, không phá vỡ `script.js`).
4. **[Verify]** Chạy `node -c` kiểm tra cú pháp, test trên `http://localhost:8080` bằng `browser` subagent (0 console error).
5. **[Sync]** Đồng bộ toàn bộ sang `dist/` và ghi nhận kết quả vào Nhật Ký Chu Kỳ bên dưới.

Khi người dùng nhắn **"tạm dừng"**, dừng ngay vòng lặp và lưu trạng thái vào file này.

---

## 📋 Hàng Đợi Chu Kỳ Tự Động (Auto-Queue)
- [x] **Cycle 0**: Hợp nhất 3 dự án (`tỏ tình` + `Documents` + `anniversary-website`), chuyển sang 100% Chạm & Tự Động, Rạp Chiếu Phim 6 Thumbnail, Tarot 3D, Radio Đôi Ta, Green Flags Bingo, Polaroid Scrapbook, Slideshow Tự Động.
- [x] **Cycle 1**: Tích hợp API AI miễn phí (`Pollinations.ai` + smart local fallback) qua `/api/ai-guide` cùng trợ lý hướng dẫn 1-chạm **Antigravity 🌸** (`#u-ai-guide-fab`) có khả năng tự điều hướng & đọc giọng tiếng Việt.
- [x] **Cycle 2**: Nâng cấp *Vũ Trụ Ảnh* với bộ lọc màu 1-chạm (`Pastel`, `Mint`, `Film Cổ Điển`) & hiệu ứng Parallax 3D chạm nghiêng (Tilt).
- [x] **Cycle 3**: Tối ưu hóa bố cục mobile (`ending-nav` cuộn ngang mượt mà trên màn hình nhỏ).
- [x] **Cycle 4**: Tạo thẻ **Our Love Wrapped 9:16** (`#u-wrapped-card`) tự động tổng hợp số ngày yêu, độ hòa hợp & kỷ niệm để tải PNG làm story.
- [x] **Cycle 5**: Thêm **Bảng Huy Hiệu Kỷ Niệm** (`#u-badges-grid` lưu tự động vào `localStorage`), hiệu ứng **Tap-to-Bloom** nở hoa/tim khi chạm, và tách vị trí `daily-note-toast` khỏi nút AI Guide trên mobile.
- [x] **Cycle 6**: Thêm **Bộ Đếm Mốc Kế Tiếp Tự Động** (`05/10`, `23/11`, `06/09`) & **Chế Độ Đèn Ngủ Dịu Mắt** (`🌙 Đèn Ngủ`) tự bật sau 21h.
- [x] **Cycle 7**: Thêm **Trình Trộn Âm Thanh Tự Nhiên 1-Chạm** (`#u-ambient-mixer` dùng Web Audio API trộn mưa êm, sóng Phan Rí, chuông gió hoạt động 100% offline).
- [x] **Cycle 8**: Tối ưu hóa `sw.js` (`khanh-ngan-world-v3` cache đầy đủ toàn bộ `comic_1..6` & `pic1..6`), kiểm tra cú pháp toàn bộ JS, và đồng bộ `dist/`.
- [x] **Cycle 9**: Bổ sung **Chế Độ Đọc Đêm (`#u-night-reader-btn`)** êm mắt cho Story & Tiếng Lòng + **Tự Động Kiểm Tra & Phục Hồi Ảnh Lỗi (`initNightReaderAndImageGuard`)**.
- [x] **Cycle 10**: Thêm **Nhật Ký Cảm Xúc 1-Chạm (`#u-mood-checkin-pills`)** lưu lịch sử tâm trạng vào `localStorage` & gửi sự kiện `/api/event`.
- [x] **Cycle 11**: Thêm **Bộ Đếm Tuần/Tháng/Năm Yêu** (`#u-love-units-row`) & **Thẻ Mã QR Chia Sẻ Nhanh 1-Chạm** (`#u-copy-link-btn`) trong tab *Đồng Hồ*.
- [x] **Cycle 12**: Thêm **Lời Nhắn Theo Tâm Trạng 1-Chạm (`#u-topic-notes-box`)** trong tab *Kỷ Niệm* (Ngủ ngon, Buổi sáng, Động viên, Nhớ Sirius).
- [x] **Cycle 13**: Thêm **Hiệu Ứng Mưa Sao Băng 1-Chạm (`#u-shooting-star-btn`)** trong tab *Điều Ước* & kiểm tra toàn bộ cú pháp JS.
- [x] **Cycle 14**: Thêm **Hiệu Ứng Ánh Kim (Shimmer)** cho Giấy Chứng Nhận Tình Yêu & nút **🔊 Nghe Lời Chúc Hàng Ngày** trên `#daily-love-note`.
- [x] **Cycle 15**: Thêm **Album Kỷ Niệm 4 Mùa 1-Chạm (`#u-season-box`)** trong *Vũ Trụ Ảnh* (Xuân, Hạ, Thu 05/10, Đông 23/11).
- [x] **Cycle 16**: Thêm **Tương Tác Nhịp Tim 72 BPM (`#u-heartbeat-tap`)** tăng nhịp đập khi chạm & kiểm tra toàn vẹn thư mục `dist/`.
- [x] **Cycle 17**: Thêm **Bộ Sưu Tập 4 Khung Màu 1-Chạm** (`#u-wrapped-themes`) cho thẻ *Our Love Wrapped 9:16* trước khi tải PNG.
- [x] **Cycle 18**: Thêm **Nút Bật/Tắt Nhanh Nhạc Nền 1-Chạm (`#u-quick-bgm-btn`)** trên thanh công cụ nổi đồng bộ trực tiếp với `#bg-music`.
- [x] **Cycle 19**: Thêm **Bộ Đếm Lượt Ghé Thăm (`#u-visit-count-badge`)** & **Nút Chạm Cuộn Mượt Về Đầu Trang (`#u-back-top-btn`)**.
- [x] **Cycle 20**: Thêm **Lightbox Phóng To Ảnh 1-Chạm (`#u-collage-lightbox`)** cho toàn bộ ảnh trong *Collage Chúng Mình* (`pic1`–`pic6`).
- [x] **Cycle 21**: Tạo Skill tự động hóa `.agents/skills/khanh-ngan-auto-dev/SKILL.md` + **Đếm Mốc 1000 Ngày (`#u-cd-1000`)** + **Chạm Tiêu Đề Thả Tim Bay**.
- [x] **Cycle 22**: Tạo Skill `.agents/skills/zero-typing-ui-auditor/SKILL.md` + **Hiệu Ứng Nền Rơi 1-Chạm (`#u-falling-fx-btn`)** (`🌸 Hoa Rơi` / `💖 Tim Bay` / `✨ Đom Đốm`).
- [x] **Cycle 23**: Chạy kiểm toán Zero-Typing UI theo `zero-typing-ui-auditor` (0 ô nhập chữ/tìm kiếm lộ ra) & xác minh toàn vẹn 100% file trong `dist/`.
- [x] **Cycle 24**: Thêm **Bộ Đếm Hẹn Gặp Cuối Tuần (`#u-cd-weekend`)** & **Nút Rút 1 Câu Thương Ngẫu Nhiên (`#u-random-sweet-btn`)**.
- [x] **Cycle 25**: Mở rộng sâu nội dung & câu chuyện: Thêm **Cuốn Nhật Ký 5 Chương (`#u-storybook-body`)** & **3 Điều Nhỏ Anh Luôn Nhớ Về Em** trong *Chúng Mình* và *Tiếng Lòng*.
- [x] **Cycle 26** *(Tập trung câu chuyện)*: Thêm **20 Mẩu Chuyện Đời Thường Của Đôi Ta (`#u-story20-card`)** trong tab *Kỷ Niệm* với điều hướng 1-chạm.
- [x] **Cycle 27** *(Tập trung nội dung)*: Bổ sung **Góc "10 Điều Khiến Anh Thương Khánh Ngân" (`#u-reasons10-grid`)** chạm mở từng thẻ hoặc mở tất cả trong tab *Dành Cho Ngân*.
- [x] **Cycle 28** *(Tập trung câu chuyện)*: Thêm **Nút Nghe Đọc Chương Truyện (`#u-storybook-speak-btn`)** cho Cuốn Nhật Ký 5 Chương.
- [x] **Cycle 29** *(Tập trung nội dung)*: Bổ sung **Góc "Chuyến Đi Tương Lai Của Đôi Ta" (`#u-future-trips-box`)** với 4 hành trình mơ ước 1-chạm (Đà Lạt, Phú Quốc, Hội An, Hà Nội).
- [x] **Cycle 30** *(Tập trung nội dung)*: Bổ sung **7 Thông Điệp Cho 7 Ngày Trong Tuần (`#u-weekday-notes-box`)** tự động hiển thị theo thứ hiện tại trong tab *Dành Cho Ngân*.
- [x] **Cycle 31** *(Tập trung câu chuyện)*: Thêm **Từ Điển Ký Hiệu Riêng Của Đăng & Ngân (`#u-lore-dict-box`)** giải mã 6 biểu tượng (`05/10`, `1314`, `Sirius Đen`, `Nón Hồng`, `Tóc Râu Tôm`, `Nick & Judy`).
- [x] **Cycle 32** *(Tập trung nội dung)*: Mở rộng **12 Lời Nhắn Hàng Ngày** trên `#daily-love-note` & thêm nút chạm đổi câu (`#u-daily-note-next`).
- [x] **Cycle 33** *(Tập trung câu chuyện)*: Thêm **Góc "Chuyện Hậu Trường: Đăng Làm Web Tặng Em" (`#u-behind-scenes-box`)** với 4 phần chuyện 1-chạm trong tab *Dành Cho Ngân*.
- [x] **Cycle 34** *(Tập trung nội dung)*: Bổ sung **6 Lời Hứa Nhỏ Hàng Ngày Của Chàng Trai Xử Nữ (`#u-virgo-promises`)** trong tab *Tiếng Lòng*.
- [x] **Cycle 35** *(Tập trung câu chuyện)*: Thêm **Góc "Kỷ Niệm Quán Ăn & Món Ngon Của Đôi Ta" (`#u-foodie-box`)** với 4 món kỷ niệm 1-chạm trong tab *Chúng Mình*.
- [x] **Cycle 36** *(Tập trung nội dung)*: Thêm **Lời Nhắn Bí Mật Khi Chạm Avatar Xử Nữ ♍ & Nhân Mã ♐** (`#u-profile-whisper`) trong hồ sơ đôi ta.
- [x] **Cycle 37** *(Tập trung câu chuyện)*: Thêm **Thư Nhắn Lúc Nửa Đêm (`22h–04h`)** tự động nhắc Khánh Ngân ngủ sớm dịu dàng.
- [x] **Cycle 38** *(Tập trung nội dung)*: Bổ sung **Góc "Những Ca Khúc Gắn Với Kỷ Niệm Đôi Ta" (`#u-songs-story-box`)** giải thích câu chuyện sau 4 bài hát trong tab *Tiếng Lòng*.
- [x] **Cycle 39** *(Tập trung câu chuyện)*: Thêm **Góc "4 Lời Nguyện Ước Bốn Mùa" (`#u-season-wishes-box`)** chạm thắp sáng từng mùa trong tab *Điều Ước*.
- [x] **Cycle 40**: Làm mới gói ZIP sạch `d:\Dally\khanh-ngan-website-clean.zip` (bao gồm toàn bộ Cycle 0–39) & kiểm toán toàn bộ cú pháp JS + `dist/`.
- [ ] **Cycle 41** *(Kế tiếp — Tập trung nội dung)*: Bổ sung **Góc "Cảm Nhận Của Em Về Thế Giới Này"** (4 nút phản hồi cảm xúc 1-chạm lưu vào `localStorage`) trong tab *Dành Cho Ngân*.

---

## 📝 Nhật Ký Các Chu Kỳ Đã Chạy
- `2026-11-29 19:58`: Hoàn tất **Cycle 0** — Hợp nhất 3 codebase, triển khai Zero-Typing UX, đồng bộ `dist/`.
- `2026-12-02 14:44`: Hoàn tất **Cycle 9** — Night Reader + Image Health Guard, đồng bộ `dist/`.
- `2026-12-02 14:45`: Hoàn tất **Cycle 10** — Nhật Ký Cảm Xúc 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 14:47`: Hoàn tất **Cycle 11** — Bộ Đếm Tuần/Tháng/Năm & Thẻ Mã QR Chia Sẻ Nhanh, đồng bộ `dist/`.
- `2026-12-02 14:48`: Hoàn tất **Cycle 12** — Lời Nhắn Theo Tâm Trạng 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 14:49`: Hoàn tất **Cycle 13** — Mưa Sao Băng 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 14:49`: Hoàn tất **Cycle 14** — Shimmer Chứng Nhận & Nghe Lời Chúc Hàng Ngày, đồng bộ `dist/`.
- `2026-12-02 14:51`: Hoàn tất **Cycle 15** — Album Kỷ Niệm 4 Mùa 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 14:52`: Hoàn tất **Cycle 16** — Nhịp Tim Tương Tác & Kiểm tra `dist/`, đồng bộ `dist/`.
- `2026-12-02 14:53`: Hoàn tất **Cycle 17** — 4 Khung Màu 1-Chạm cho Wrapped 9:16, đồng bộ `dist/`.
- `2026-12-02 14:54`: Hoàn tất **Cycle 18** — Nút Nhạc Nền 1-Chạm trên toolbar, đồng bộ `dist/`.
- `2026-12-02 14:56`: Hoàn tất **Cycle 19** — Bộ Đếm Ghé Thăm & Nút Về Đầu Trang, đồng bộ `dist/`.
- `2026-12-02 14:58`: Hoàn tất **Cycle 20** — Collage Lightbox 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 14:59`: Hoàn tất **Cycle 21** — Tạo Skill `khanh-ngan-auto-dev`, Mốc 1000 Ngày & Chạm Tiêu Đề Thả Tim, đồng bộ `dist/`.
- `2026-12-02 15:00`: Hoàn tất **Cycle 22** — Tạo Skill `zero-typing-ui-auditor` & Hiệu Ứng Nền Rơi 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 15:01`: Hoàn tất **Cycle 23** — Kiểm toán Zero-Typing UI & toàn vẹn `dist/`.
- `2026-12-02 15:02`: Hoàn tất **Cycle 24** — Đếm Ngược Cuối Tuần & Câu Thương Ngẫu Nhiên 1-Chạm, đồng bộ `dist/`.
- `2026-12-02 15:03`: Hoàn tất **Cycle 25** — Cuốn Nhật Ký 5 Chương & Những Điều Nhỏ Anh Luôn Nhớ, đồng bộ `dist/`.
- `2026-12-02 15:05`: Hoàn tất **Cycle 26** — 20 Mẩu Chuyện Đời Thường Của Đôi Ta, đồng bộ `dist/`.
- `2026-12-02 15:06`: Hoàn tất **Cycle 27** — 10 Điều Khiến Anh Thương Khánh Ngân, đồng bộ `dist/`.
- `2026-12-02 15:07`: Hoàn tất **Cycle 28** — Giọng Đọc Tự Động Cho Cuốn Nhật Ký 5 Chương, đồng bộ `dist/`.
- `2026-12-02 15:09`: Hoàn tất **Cycle 29** — Chuyến Đi Tương Lai Của Đôi Ta, đồng bộ `dist/`.
- `2026-12-02 15:12`: Hoàn tất **Cycle 30** — 7 Thông Điệp Cho 7 Ngày Trong Tuần, đồng bộ `dist/`.
- `2026-12-02 15:15`: Hoàn tất **Cycle 31** — Từ Điển Ký Hiệu Riêng Của Đăng & Ngân, đồng bộ `dist/`.
- `2026-12-02 15:18`: Hoàn tất **Cycle 32** — 12 Lời Nhắn Hàng Ngày & Nút Đổi Câu, đồng bộ `dist/`.
- `2026-12-02 15:20`: Hoàn tất **Cycle 33** — Chuyện Hậu Trường Làm Web Tặng Em, đồng bộ `dist/`.
- `2026-12-02 15:23`: Hoàn tất **Cycle 34** — 6 Lời Hứa Nhỏ Hàng Ngày Của Chàng Trai Xử Nữ, đồng bộ `dist/`.
- `2026-12-02 15:29`: Hoàn tất **Cycle 35** — Kỷ Niệm Quán Ăn & Món Ngon Của Đôi Ta, đồng bộ `dist/`.
- `2026-12-02 15:31`: Hoàn tất **Cycle 36** — Chạm Avatar Xử Nữ & Nhân Mã, đồng bộ `dist/`.
- `2026-12-02 15:33`: Hoàn tất **Cycle 37** — Thư Nhắn Lúc Nửa Đêm (`22h–04h`), đồng bộ `dist/`.
- `2026-12-02 15:36`: Hoàn tất **Cycle 38** — Những Ca Khúc Gắn Với Kỷ Niệm Đôi Ta, đồng bộ `dist/`.
- `2026-12-02 15:39`: Hoàn tất **Cycle 39** — 4 Lời Nguyện Ước Bốn Mùa, đồng bộ `dist/`.
- `2026-12-02 15:42`: Hoàn tất **Cycle 40** — Kiểm toán toàn hệ thống & làm mới gói ZIP sạch.
