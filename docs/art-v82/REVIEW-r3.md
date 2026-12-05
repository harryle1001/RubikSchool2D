# v82 · Vòng 3

Giám khảo độc lập, chỉ chấm theo ảnh (review.png, review-night.png, atlas art-v80, 8 ảnh SAU ngày + 8 ảnh SAU đêm).

| Tiêu chí | Điểm | Lý do ngắn |
|---|---|---|
| 1. Thống nhất phong cách | 6.5 | Nhà phố, cây, hồ, bờ biển đã cùng một kiểu pixel. Vẫn lạc tông: tháp kính (dải xanh trơn, vạch trắng mảnh, không viền), bệ "THE RUBIK SCHOOL" (khối be phẳng, không viền, không vân), bò sữa, hươu cao cổ, voi và nhà nông trại cam ở trang trại trông phẳng như vector. |
| 2. Bảng màu (cả đêm) | 7 | Màu ngày tươi, đúng tông thiếu nhi, mái ngói đủ 3 sắc độ. Đêm chủ yếu là phủ một lớp màu tối với vài quầng đèn. Tháp kính phát xanh lơ rất gắt, lệch hẳn khỏi bảng màu, còn cát đêm ngả xám đục. |
| 3. Dễ đọc ở 32px | 7.5 | Nhà, cây, bến câu, lều, thú đọc rõ. Các nét cỏ xoắn màu đen rải trên bãi cỏ (hồ, trường, trang trại) đọc như vết bẩn hoặc chữ nguệch ngoạc. |
| 4. Lát nền liền mạch | 7.5 | Cỏ, cát và nước lát không thấy đường nối. Mép cỏ–cát ở bờ biển (bên trái) là một dải thẳng đứng gồm 2 lớp xanh nhạt, nhìn ra rõ là dải lặp. |
| 5. Chuyển tiếp nền (cả bờ biển) | 6.5 | Mép cát–biển đã lượn tự nhiên, có bọt và đá, tiến bộ lớn. Nhưng dọc mép nước vẫn còn một hàng vạch trắng ngắn thẳng đứng xếp thành cột (x≈610), và chỗ đường đất chạm nước có mảnh cam lởm chởm. Mép hồ ở khu hồ đã thành một đường viền nâu, nhưng còn bậc răng cưa ở chỗ cong. Ao có 4 lớp (viền tối, vòng cát, viền cỏ, nước) nên rối. |
| 6. Cây, đồ vật, nhà | 7.5 | Nhà phố đẹp, mái gạch sạch, không còn nhiễu ô cờ. Cây và lều tốt. Cầu gỗ ở hồ sạch, không thấy chấm lỗi. Khối Rubik đã có viền và ô pixel nhưng mặt vẫn phẳng, không có đổ bóng trái-trên. Tháp kính và bệ trường vẫn kiểu vector. |
| 7. Dễ thương với trẻ em | 8 | Màu vui, nhiều chi tiết dễ thương (vịt, lều, khinh khí cầu, chợ có mái sọc). Khu trường là khu kém hấp dẫn nhất vì tháp và bệ thô cứng. |

**Trung bình: 7.2 / 10** (chưa đạt mục tiêu ≥8)

## Việc còn lại

1. **Trường: tháp kính.** Vẽ lại thành sprite pixel có viền 1px xanh đậm, 3 sắc độ kính, ánh sáng từ trái-trên, các ô cửa sổ theo lưới 2–4px. Bỏ dải gradient và vạch trắng mảnh. Ban đêm chỉ cho sáng vài ô cửa vàng ấm thay cho cả khối xanh lơ.
2. **Trường: bệ "THE RUBIK SCHOOL" và khối Rubik.** Bệ cần viền nâu đậm, vân đá hoặc gạch, mặt trên sáng hơn mặt trước, có bóng đổ. Khối Rubik: mặt trên sáng nhất, mặt trái vừa, mặt phải tối, mỗi ô có 1px highlight ở góc trái-trên.
3. **Bờ biển: xoá hàng vạch trắng thẳng đứng dọc mép nước.** Thay bằng bọt sóng chạy theo đường lượn của bờ. Làm sạch mảnh cam lởm chởm ở chỗ đường đất/cầu gặp nước. Phá dải thẳng cỏ–cát bên trái bằng mép lượn giống mép cát–biển.
4. **Ban đêm: tạo chiều sâu.** Thêm bóng đổ dài phía dưới-phải cho nhà và cây, cho cửa sổ nhà sáng vàng, làm nước tối dần ra xa, và giữ cát ở tông be lạnh thay vì xám đục. Giảm quầng sáng trắng to trên bãi cát.
5. **Trang trại: đồng bộ thú và nhà nông trại.** Vẽ lại voi, hươu cao cổ, bò và nhà cam theo cùng viền 1px tối và 3 sắc độ như nhà phố.
6. **Ao và hồ: gọn mép.** Ao chỉ nên giữ viền đá hoặc cát và một đường mép nước; bỏ lớp cỏ thừa bên trong. Hồ: làm mịn các bậc răng cưa ở chỗ cong (tối đa 2px mỗi bậc). Giảm mật độ và độ đậm của các nét cỏ xoắn đen trên bãi cỏ.
