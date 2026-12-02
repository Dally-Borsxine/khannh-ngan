---
name: zero-typing-ui-auditor
description: Tự động kiểm toán giao diện tại d:\Dally\tỏ tình để đảm bảo 100% thao tác chạm (Zero-Typing UX) và không có ô nhập chữ hoặc thanh tìm kiếm lộ ra ngoài.
---

# 👆 Skill: Zero-Typing UI Auditor

Dùng skill này để kiểm tra định kỳ `d:\Dally\tỏ tình\index.html`:
1. Quét toàn bộ thẻ `<input>` và `<textarea>` hiển thị:
   - Mọi `<input type="text">`, `<input type="search">`, `<textarea>` phải được thay thế bằng **Thẻ Chạm 1-Lần (`.u-tap-chip`)** hoặc ẩn (`display: none;`) nếu chỉ giữ làm cầu nối ID cho `script.js`.
2. Kiểm tra không có thanh tìm kiếm thủ công nào hiển thị cho người dùng.
3. Kiểm tra nút điều khiển chạm trên thiết bị di động có kích thước tối thiểu dễ chạm (`>= 36px`) và không bị che bởi thanh công cụ nổi.
