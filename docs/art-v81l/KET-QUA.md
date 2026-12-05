# v81l · Kết quả đo và ảnh so sánh

Ảnh ghép **trước | sau** (cùng trang, tắt/bật lớp v81l): `so-sanh/<cảnh>-<bậc>-<máy>.jpg`.
Cảnh: `trua` 12:00 nắng hè · `hoanghon` 17:42 nắng hè · `dem` 21:30 hè (có 16 cửa sổ mẫu + 1 quầng phép qua API, giả lập phần v81b) ·
`mua` 16:40 mưa · `thu` 14:00 gió thu · `tuyet` 15:00 tuyết đông. Điểm chụp: phố nhà người chơi (đèn đường, nhà, đường đá).
Công cụ: `node tools/art/v81l-shots.js <thư-mục> both` rồi `bash tools/art/v81l-sheet.sh <thư-mục> docs/art-v81l/so-sanh`.

## FPS đứng yên (lượt r2, trung bình 2 lần đo xen kẽ trước/sau) — trước → sau (ms CPU của v81l mỗi khung)

**Lưu ý:** lúc đo máy đang chạy cùng lúc 3 phiên game + Antigravity + Unity, nên FPS dao động ±20% giữa các lần đo
ngay cả khi tắt v81l. Số ổn định là **ms CPU của v81l** (đo trong game): máy tính 0,01–0,19 ms; điện thoại CPU ×4 0,07–2,3 ms
(cao nhất: đêm bậc Đẹp, 17 nguồn sáng + 36 đom đóm + vũng sáng đèn đường).

### Máy tính 1440×900 (RTX 4060 Ti, bỏ trần 60 fps)

| Cảnh | Mượt | Cân bằng | Đẹp | Đẹp + GPU |
|---|---|---|---|---|
| trua | 228.6 → 243.7 (0.02 ms) | 229.9 → 214.9 (0.03 ms) | 199.6 → 198.3 (0.02 ms) | 192.6 → 174.5 (0.02 ms) |
| hoanghon | 216.8 → 234.2 (0.01 ms) | 191.9 → 181 (0.02 ms) | 158.4 → 159.7 (0.04 ms) | 156.4 → 149.6 (0.02 ms) |
| dem | 193 → 204.8 (0.04 ms) | 183.5 → 174.1 (0.11 ms) | 166.8 → 174.4 (0.19 ms) | 155.3 → 173.3 (0.02 ms) |
| mua | 202.8 → 175 (0.02 ms) | 187 → 181.6 (0.07 ms) | 176.4 → 169.8 (0.11 ms) | 184.2 → 184.6 (0.08 ms) |
| thu | 183.3 → 189.1 (0.08 ms) | 191.7 → 188.1 (0.12 ms) | 184.1 → 173.3 (0.17 ms) | 202.1 → 180.1 (0.11 ms) |
| tuyet | 196.7 → 194.4 (0.09 ms) | 179 → 172.8 (0.12 ms) | 203.1 → 206.7 (0.15 ms) | 164.7 → 143.7 (0.17 ms) |

### Điện thoại 390×844, CPU ×4

| Cảnh | Mượt | Cân bằng | Đẹp |
|---|---|---|---|
| trua | 14.2 → 15.6 (0.17 ms) | 24.3 → 34.2 (0.16 ms) | 40.2 → 37.9 (0.07 ms) |
| hoanghon | 21.8 → 18.4 (0.19 ms) | 26.6 → 33 (0.24 ms) | 25.3 → 26.8 (0.18 ms) |
| dem | 4.6 → 6.7 (1.32 ms) | 22.4 → 22.5 (0.42 ms) | 13.9 → 11.8 (2.31 ms) |
| mua | 8.8 → 8.9 (0.63 ms) | 6.1 → 8.9 (0.89 ms) | 9.6 → 9.7 (1.32 ms) |
| thu | 8 → 7.8 (0.91 ms) | 7.4 → 7.6 (0.96 ms) | 32.8 → 37.1 (0.52 ms) |
| tuyet | 35.6 → 36.5 (0.22 ms) | 35.8 → 28.7 (0.46 ms) | 29 → 32.1 (0.52 ms) |

## Đối chiếu yêu cầu

| Yêu cầu | Kết quả |
|---|---|
| Đẹp ≥ 45 fps máy tính thật | thấp nhất 143,7 fps (tuyết, Đẹp + GPU) — **đạt** |
| Mượt trên điện thoại tụt ≤ 5 fps | chênh −3,4 … +2,1 fps (6 cảnh) — **đạt** (trong mức nhiễu đo) |
| 0 lỗi console | 0 lỗi ở cả máy tính và điện thoại, mọi lượt — **đạt** |
| Màu theo bảng 32 màu, không bẩn | hạt/quầng lấy màu từ bảng; LUT GPU kéo về bảng; canvas dùng multiply (không phủ mờ) |

Số đầy đủ: `fps-r1.json`, `fps-r1-dem-mua-thu-tuyet.json` (r1, lượt soát vòng 1), `fps-r2.json` (r2). Nhật ký: `logs/`.
Ảnh thô PNG (≈ 22 MB mỗi lượt) không đưa vào repo.
