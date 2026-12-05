# v82 · Vòng 2

Giám khảo chỉ xem ảnh: `review.png`, `review-night.png`, `assets/art-v80/preview.png`, 8 ảnh `after/` và 8 ảnh `night-after/`.

| Tiêu chí | Điểm | Lý do ngắn |
|---|---|---|
| 1. Thống nhất phong cách | 6 | Atlas v80, nhà phố, cây, cỏ đã cùng một kiểu. Khối Rubik và bệ "THE RUBIK SCHOOL" vẫn là hình vector phẳng: mặt xám trơn, không viền tối, không đổ bóng pixel. Tháp kính vẫn dải dọc kiểu gradient. Một số thú ở trang trại (voi, hươu cao cổ, lạc đà) có độ chi tiết và cỡ pixel khác các con còn lại. |
| 2. Bảng màu (cả đêm) | 7 | Ban ngày màu tươi, hợp nhau. Ban đêm có ám xanh và quầng đèn ấm, nhưng cả cảnh tối đều nhau, ít tương phản. Tháp kính phát sáng xanh ngọc chói, lệch hẳn khỏi bảng màu. Vệt nước trắng xanh ở bờ biển lạnh và gắt. |
| 3. Dễ đọc ở 32px | 7 | Nhà, cây, nhân vật và biển tên đều đọc tốt. Rubik dễ nhận ra nhưng nét quá "sạch", không giống pixel. Thú nhỏ trong chuồng và hoa ở cánh đồng bị nhoè thành chấm. |
| 4. Lát nền liền mạch | 7 | Cỏ, cát, đá lát không thấy đường nối ô. Nền cát vẫn có hoạ tiết lặp đều dễ nhận ra. Cầu gỗ ở bờ biển: hai mép trên và dưới ván có chuỗi chấm xanh/xám lỗi chạy dọc suốt cầu, cả ngày lẫn đêm. |
| 5. Chuyển tiếp nền (cả bờ biển) | 5 | Bờ cát–biển đã có đoạn lượn (vùng 10, 12), nhưng một đường thẳng đứng màu xanh nhạt/trắng vẫn cắt dọc qua toàn bộ màn hình ở mép nước, nên mép lượn chỉ như dán lên trên. Mép hồ ở `ho` và `ao` có nhiều lớp: bọt trắng răng cưa, rồi viền nâu, rồi vòng đá, rồi vòng cỏ. Mép cỏ–cát bên trái bờ biển có hai lớp xanh đậm/nhạt, thành bậc thang. |
| 6. Cây / đồ vật / nhà | 7 | Mái ngói ở phố đã hết nhiễu ô cờ, nhà rất đẹp. Cây và bụi đồng bộ. Điểm trừ: bệ trường xám phẳng, tháp kính, chuồng trại tối giản. Thuyền cam ở hồ nhìn phẳng, ít khối. |
| 7. Dễ thương với trẻ em | 8 | Màu tươi, nhà như đồ chơi, có nhiều thú và lều trại. Bệ trường xám lạnh làm khu trường kém vui. |

**Trung bình: 6,7 / 10** (mục tiêu ≥ 8, chưa đạt)

## Việc cần sửa

1. **Bờ biển, đường thẳng ở mép nước (bobien, vùng 10–12):** bỏ hẳn cột xanh nhạt/trắng thẳng đứng ở mép cát–biển. Chỉ giữ một đường bọt 1–2px chạy theo mép lượn. Mép lượn phải đi suốt chiều cao bờ, biên độ 4–12px, chu kỳ không đều (khoảng 48–96px), không cắt ngang thành từng đoạn theo ô.
2. **Khối Rubik và bệ trường (truong, vùng 1–2):** vẽ lại bằng pixel. Viền 1px màu tối cùng tông cho từng ô màu. Mỗi ô có 1px sáng ở cạnh trái-trên. Mặt trên sáng, mặt phải tối hơn khoảng 2 bậc. Bệ dùng màu kem/đá ấm thay cho xám phẳng, có viền tối và đổ bóng pixel 2–3px ở góc phải-dưới.
3. **Tháp kính (truong):** đổi các dải gradient dọc thành 3–4 tông lấy từ bảng 32 màu: kính chia ô 4×6px, 1 cột sáng phía trái, viền tối 1px. Ban đêm chỉ cho vài ô cửa sổ sáng vàng ấm, bỏ quầng xanh ngọc phát sáng cả thân.
4. **Ván cầu bờ biển (bobien):** xoá chuỗi chấm xanh/xám ở hai mép trên và dưới cầu. Ván cần 1px viền tối ở dưới và 1px sáng ở trên. Cột trụ cách đều, có bóng đổ 2px xuống cát/nước.
5. **Mép hồ và ao (ho vùng 4–6, ao vùng 19–21):** chỉ giữ một viền: 1px tối cùng tông nước, rồi 1 dải bờ (cát hoặc đá). Bỏ lớp bọt trắng răng cưa, hoặc làm nó mảnh 1px, đứt quãng, chỉ ở phía bị sáng. Cạnh elip phải mượt, không thành bậc 2–3px.
6. **Chiều sâu ban đêm (mọi cảnh night):** thêm viền sáng 1px ấm ở phía mái và cây gần đèn. Vũng đèn tròn mềm dưới mỗi cột đèn, trên cát/cỏ/đá. Bóng đổ của nhà và cây đậm hơn ban ngày. Giảm quầng sáng trắng trên cát bờ biển (đang loá, mất hoạ tiết).
7. **Mép cỏ–cát (bobien bên trái, vùng 11):** gộp hai lớp xanh đậm/nhạt thành một mép lượn có 1px viền tối và vài búi cỏ lấn ra cát. Bỏ bậc thang vuông.
8. **Trang trại (trangtrai, vùng 7–9):** đưa các thú về cùng cỡ pixel và cùng kiểu viền 1px tối. Thêm vân gỗ và khối sáng/tối cho chuồng và chuồng bò. Mặt hồ chim cánh cụt và hồng hạc dùng cùng một kiểu mép nước như ở mục 5.
