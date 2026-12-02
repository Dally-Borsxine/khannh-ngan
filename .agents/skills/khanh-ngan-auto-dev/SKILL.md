---
name: khanh-ngan-auto-dev
description: Chu trình tự động phát triển liên tục cho website "Thế Giới Dành Riêng Cho Khánh Ngân" (d:\Dally\tỏ tình) với 2 lệnh khởi động / tạm dừng.
---

# 🌸 Skill: Khánh Ngân Auto-Dev Cycle

Skill này giúp Antigravity tự động hóa toàn bộ quá trình nâng cấp, kiểm tra và đồng bộ website tại `d:\Dally\tỏ tình` mà không cần người dùng giao từng việc nhỏ.

## 1. Lệnh Điều Khiển
- **`khởi động`**: Đặt `RUNNING` trong `.agents/auto-dev-cycle.md`, bật Cron `*/3 * * * *` (nếu chưa chạy), và thực thi ngay chu kỳ tiếp theo.
- **`tạm dừng`**: Đặt `PAUSED` trong `.agents/auto-dev-cycle.md` và hủy toàn bộ Cron đang chạy bằng `manage_task`.

## 2. Nguyên Tắc Bất Biến Khi Phát Triển
1. **100% Chạm & Tự Động (Zero-Typing UX)**: Không thêm ô nhập chữ hay thanh tìm kiếm thủ công; mọi tính năng mới phải dùng nút chạm 1 lần, chạm giữ, vuốt, hoặc tự động chạy.
2. **Bảo Toàn Invariants (`.agents/AGENTS.md`)**:
   - Anh: `06/09/2007` (Sirius đen, Xử Nữ ♍, Phan Rí Cửa).
   - Em: `23/11/2007` (Em Bé Nón Hồng, tóc râu tôm, Nhân Mã ♐).
   - Ngày kỷ niệm: `05/10/2024` • PIN: `1314` (dự phòng `0510`).
   - Tên trợ lý duy nhất: **Antigravity**.
3. **Tách Module An Toàn**: Mọi nâng cấp mới viết vào `unified-spaces.css` và `unified-spaces.js` (trong IIFE), không làm hỏng `script.js`.
4. **Tự Sinh Chu Kỳ Mới**: Khi hàng đợi trong `.agents/auto-dev-cycle.md` hoàn tất, tự động đề xuất và thêm chu kỳ tiếp theo (ưu tiên: trải nghiệm cảm xúc, hiệu ứng thị giác pastel/mint, tối ưu mobile/offline PWA).
5. **Bắt Buộc Sau Mỗi Chu Kỳ**: Chạy `node -c` kiểm tra cú pháp toàn bộ JS và đồng bộ sang `dist/`.
