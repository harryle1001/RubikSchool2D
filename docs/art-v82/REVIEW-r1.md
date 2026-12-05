# v82 · Vòng 1

Nhận xét chỉ dựa trên ảnh (review.png, review-night.png, preview atlas v80, ảnh SAU đủ cỡ). Chấm theo bản SAU.

## Bảng điểm

| Tiêu chí | Điểm | Lý do ngắn |
|---|---|---|
| 1. Thống nhất phong cách giữa các khu | 6 | Phố, cánh đồng hoa, cây cối đã cùng một bộ v80; nhưng tháp kính (gradient kiểu vector), khối "THE RUBIK SCHOOL" xám phẳng và thú vườn thú (mỗi con một kiểu vẽ, cỡ khác nhau) vẫn lạc tông. |
| 2. Bảng màu (cả ban đêm) | 6 | Ban ngày sáng, mềm, dễ chịu. Ban đêm chỉ là phủ tối ngả xanh rêu/ô liu, không chuyển lạnh xanh tím, đèn ấm quá ít; ở bờ biển có quầng sáng vàng nhoè to, bệt, không ra pixel. |
| 3. Dễ đọc ở 32px | 7 | Nhà, biển tên, luống hoa, nhân vật đọc tốt. Trừ: các nét "cỏ vẽ nguệch ngoạc" màu đen rải khắp nền nhìn như vết bẩn/côn trùng; bù nhìn và đèn đường quá mảnh. |
| 4. Lát nền liền mạch | 6 | Không thấy đường nối gãy, nhưng mẫu chữ "x" trên cỏ và vân chéo trên cát lặp đều như giấy kẻ ô, nhìn ra lưới khi màn hình rộng. |
| 5. Chuyển tiếp nền (cả bờ biển) | 5 | Bờ biển vẫn là một đường thẳng đứng có vạch xanh bạc hà chạy suốt, thêm vài vết lõm rồi lặp lại; đường đất cứ thế chạy thẳng ra biển, không phải cầu. Mép hồ là vòng elip răng cưa với viền trắng + chấm nâu cứng. Cỏ→cát dạng sóng đều tăm tắp. |
| 6. Cây, đồ vật, nhà | 6 | Cây, bụi, nhà phố, ghế, đèn đạt chuẩn atlas. Toà trường học, tháp, chuồng trại/vườn thú và khinh khí cầu giữa hồ câu chưa cùng chất lượng; nhiều vật không có bóng đổ chung. |
| 7. Dễ thương với trẻ em | 7 | Màu tươi, nhà mái màu, thú, lều trại rất hợp trẻ em. Khu trường (khu mặt tiền quan trọng nhất) lại khô cứng, kém vui. |

**Trung bình ≈ 6,1 / 10** — tiến bộ rõ ở phố và hoa, nhưng chưa tới mức 8 "phát hành được".

## Việc cần sửa (ưu tiên từ trên xuống)

1. **Bờ biển — bỏ đường thẳng.** Ở `bobien`: thay đường thẳng đứng + vạch bạc hà chạy dài bằng bộ tile autotile 47 ô (hoặc ít nhất 16 ô) cho cát↔nước, mép lượn theo nhiễu (2–4 ô lồi lõm), có 3 dải: cát ướt sẫm hơn 1 bậc → bọt trắng 1–2px đứt đoạn → nước nông xanh nhạt → nước sâu. Bọt nên chuyển động theo khung (2–3 frame).
2. **Đường đi ra biển phải là cầu tàu.** Ở `bobien`: đoạn đường đất trên mặt nước đổi thành tile cầu gỗ (ván ngang như tile gỗ trong atlas, có cọc và bóng đổ xuống nước 1px tối phía dưới). Không để đất "nổi" trên nước.
3. **Ban đêm — đổi cách tô màu.** Mọi khu: thay lớp phủ tối xanh rêu bằng bảng màu đêm riêng (map 32 màu → 32 màu đêm, ngả xanh dương–tím, giảm bão hoà), giữ mặt nước sáng hơn cỏ để có chiều sâu. Bỏ quầng sáng vàng nhoè ở bãi cát; thay bằng vòng sáng pixel 2–3 bậc (dither) dưới mỗi đèn đường, cửa sổ nhà sáng vàng ấm, đèn lều/lửa trại có vòng sáng cam.
4. **Toà "THE RUBIK SCHOOL" và tháp kính.** Ở `truong`: vẽ lại toà trường như một công trình pixel thật (mái, tường, cửa sổ, viền tối cùng tông, ánh sáng trái-trên), bỏ khối xám phẳng. Tháp kính: bỏ gradient trơn, dùng 3–4 bậc màu phẳng + phản sáng cứng, thêm viền 1px.
5. **Bỏ/vẽ lại các "nét cỏ đen nguệch ngoạc".** Tất cả khu: các nét móc câu màu gần đen rải trên cỏ đọc như vết bẩn. Đổi thành chùm cỏ 3–5px màu xanh đậm cùng tông cỏ (như cỏ trong atlas), không dùng đen.
6. **Phá lặp lại trên cỏ và cát.** Tạo 3–4 biến thể tile cỏ (trơn, có hoa nhỏ, có vệt sáng) và 2–3 biến thể cát; rải theo nhiễu có trọng số (70% trơn). Giảm độ tương phản của hoạ tiết "x" trên cỏ và vân chéo trên cát xuống còn 1 bậc màu.
7. **Mép hồ/ao.** Ở `ho` và `ao`: elip đang răng cưa từng bậc, viền trắng + chấm nâu cứng. Dùng autotile bờ cỏ↔nước với mép bờ đất 2px (sẫm dần) + bọt 1px đứt quãng; với ao có viền cát thì làm mép cát lượn mềm, không tròn đều tuyệt đối.
8. **Thống nhất thú và chuồng ở trang trại.** Ở `trangtrai`: đưa mọi con thú về cùng cỡ (khoảng 24–32px cho thú nhỏ, 32–48px thú lớn), cùng viền 1px tối cùng tông, cùng hướng sáng; hàng rào chuồng đổi sang mẫu rào gỗ của atlas (màu nâu ấm, không nâu đen). Thêm bóng đổ elip mờ dưới thú.
9. **Bóng đổ chung cho mọi vật.** Cây, nhà, đèn, ghế, thú, cầu: một bóng elip/khối màu tối trong suốt cố định lệch phải-dưới (vì sáng trái-trên). Hiện tại nơi có nơi không.
10. **Đồ vật nhỏ quá mảnh và đặt sai chỗ.** Đèn đường ở `canh-dong-hoa`/`ao` dày lên 3px, đầu đèn 6×6px; bù nhìn to ít nhất 1 ô 32px. Khinh khí cầu giữa hồ câu ở `ao` đặt lên bờ (có bóng đổ) hoặc bỏ. Mái nhà hồng ở `pho`: mặt trái kem nhạt lệch tông, đổi thành hồng sáng 1 bậc.
