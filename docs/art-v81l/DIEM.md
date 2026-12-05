# v81l · Bảng điểm (thang 100 = 62 mỹ thuật + 38 kỹ thuật, `notes/rubik2d-v81-quy-trinh.md`)

| # | Tiêu chí | Tối đa | Vòng 1 | Vòng 2 | Ai chấm · căn cứ |
|---|---|---|---|---|---|
| 1 | Đúng bảng 32 màu | 10 | 9 | | Script: mọi sprite v81l (lá 16 khung, hoa 8, tuyết đọng 4, góc nắng) 0 điểm ảnh ngoài bảng; quầng/vũng sáng = màu bảng + độ trong suốt (ánh sáng pha trên màn hình tạo màu trung gian → −1) |
| 2 | Khối và ánh sáng nhất quán | 10 | chờ | | Antigravity |
| 3 | Cùng nét với cảnh quan v80 | 10 | chờ | | Antigravity |
| 4 | Dễ nhận ra trên điện thoại 390 px | 10 | chờ | | Antigravity |
| 5 | Sinh động, chuyển ngày đêm mượt | 10 | chờ | | Antigravity |
| 6 | Đa dạng, không lặp | 6 | chờ | | Antigravity |
| 7 | Tỉ lệ, khoảng cách theo φ | 6 | chờ | | Antigravity |
| 8 | FPS điện thoại dọc tụt ≤ 5 | 12 | 12 | | phonecheck 2 lượt xen kẽ: 390×844 60/60 → 60/60 (tụt 0); bậc Mượt CPU ×4 6 cảnh chênh −3,4…+2,1 (KET-QUA.md) |
| 9 | 0 lỗi console, không tràn, chữ ≥ 14, nút ≥ 44 | 10 | 10 | | phonecheck 3 màn hình: 0 lỗi, không tràn, 0 chữ nhỏ, 0 nút nhỏ; v81l-shots 84 ảnh: 0 lỗi |
| 10 | Dung lượng tải thêm | 6 | 6 | | v81l-light.js 37,6 KB → rút gọn + brotli 8,6 KB (≤ 150 KB); không ảnh tải thêm (sprite vẽ bằng code) |
| 11 | Mã sạch | 10 | 9 | | Chỉ file mới + 1 dòng FILES; sprite sinh tất định (băm, không ngẫu nhiên); không ảnh bản quyền. −1: tác vụ "Tự lưu" của máy đã commit nhầm ảnh PNG thô vào lịch sử nhánh (đã bỏ theo dõi, nên squash khi gộp) |
| | **Tổng** | **100** | **kỹ thuật 46/48 · mỹ thuật chờ (52)** | | |

Mục chặn: màu ngoài bảng (không: sprite 0 điểm ngoài bảng) · lỗi console (0) · FPS tụt > 10 (không) · ảnh bản quyền (không).

FPS 3 bậc: xem `KET-QUA.md` (máy tính Đẹp thấp nhất 143,7 fps; điện thoại Mượt chênh ≤ 3,4 fps).
