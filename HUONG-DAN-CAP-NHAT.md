# Nguyệt Đài: hướng dẫn cập nhật game

**Đọc hết file này trước khi sửa.** Người (hoặc AI) được giao việc phải làm đúng các quy tắc dưới đây.
Viết theo bản có 135 skill (12/2026). Khi thêm nội dung, cập nhật luôn các con số trong file này.

## 1. Quy tắc bắt buộc
1. Chỉ làm đúng việc được giao. Không xóa, đổi tên hay sắp xếp lại code, skill, ảnh đang có.
2. **Không đổi thứ tự skill.** Code gọi skill bằng số thứ tự (`i==55`, `has(a,67)`). Skill mới chỉ thêm vào **cuối**.
3. **Không ghi đè ảnh cũ.** Ảnh mới dùng tên mới.
4. Lấy bản mới nhất trên git trước khi sửa. Làm trên nhánh riêng, không đẩy thẳng lên `main`.
5. Bàn giao file zip **đúng cấu trúc thư mục**, chỉ chứa file đã thêm hoặc sửa, kèm danh sách thay đổi.
6. Chưa chạy thử thì không báo là xong. Chỗ nào chưa thử được phải nói rõ.

## 2. Cấu trúc
| File | Nội dung |
|---|---|
| `index.html` | Nạp script theo thứ tự: khung-hinh, anh, skill, cap-bac, game. Không đổi thứ tự |
| `style.css` | Giao diện |
| `js/khung-hinh.js` | Khung hình gốc và danh sách ảnh `SRC` |
| `js/anh.js` | Tạo đối tượng ảnh `I` |
| `js/skill.js` | Danh sách `SK`, hàng hiệu ứng `V...`, skill bị động `PSN`/`PSID` |
| `js/cap-bac.js` | Chỉ số `ST`, cấp bậc `R`, hiệu ứng chỉ số `boost`, tab lọc `cat`, `NOCOPY` |
| `js/game.js` | Chiến đấu, máy (AI), vẽ, khung hình thêm sau `F4` |
| `assets/` | Ảnh. `s*` là nhân vật, `v*` là hiệu ứng |

## 3. Số thứ tự
- Số trong bảng skill = vị trí trong `SK` **cộng 1**. Skill 111 là `SK[110]`.
- Skill tiếp theo: số 136, tức `SK[135]`.
- Ảnh tiếp theo: `assets/s52.png`, `assets/v29.png` (đã dùng tới `s50`, `v28`).

## 4. Cân bằng và phân bậc
- Tổng 50 điểm. Mỗi chỉ số tối đa 50. Tư chất 0–10, **tốn điểm**, không tăng chỉ số.
- Máu = 2500 + 40 × điểm. Một đòn gây tối đa 40% máu tối đa.

| Cấp | Mã | Tư chất | Chỉ số tối thiểu |
|---|---|---|---|
| Hoàng | 0 | 0 | Không |
| Huyền | 1 | 1–3 | Không |
| Địa | 2 | 3–6 | Tối đa 1 |
| Thiên | 3 | 6–10 | Tối đa 2 |

- Nhiều skill: lấy tư chất cao nhất, không cộng dồn.
- Tư chất cộng các chỉ số yêu cầu không được vượt 50.
- Thứ tự chỉ số (dùng trong code): 0 Sức mạnh, 1 Tốc đánh, 2 Nhanh nhẹn, 3 Máu, 4 Giáp, 5 Kháng vật lý, 6 Kháng phép, 7 Kháng hiệu ứng, 8 Mana, 9 Giảm hồi chiêu.
- Yêu cầu tính theo **điểm**: "Mana 130" nghĩa là 5 điểm (100 + 6 × điểm).
- Yêu cầu vô lý hoặc skill quá mạnh: đề xuất chỉnh và ghi rõ đã chỉnh gì.

## Độ khó của máy
- `level` 0–4: Dễ, Thường, Khó, Cao thủ, Tông sư. Hệ số ở `AIHP`, `AIDMG`, `AIK` trong `game.js`.
- `L([a,b,c])` trong `think`: Dễ dùng `b`, Thường dùng `c`, ba mức sau tính tiếp từ `c` theo `AIK`.
- Combo nằm ở hàm `combo`; chiêu được nối ghi trong `COMBO`.

## 5. Thêm một skill
1. `skill.js`: `SK.push([tên, mana, hồi chiêu, mô tả, hàng hiệu ứng])`. Bị động thì thêm vào `PSN.push(...)` và `PSID.push(...)`.
2. `cap-bac.js`: `R['Tên']=[cấp, tư chất, [[chỉ số, mức]]]`. Thêm số vào đúng nhóm trong `cat` (2 Phòng thủ, 3 Buff, 4 Khống chế, còn lại là Tấn công).
3. `cap-bac.js`: skill không được sao chép thì thêm vào `NOCOPY`.
4. `game.js`: trong `cast` gọi `move(a,'kiểu',...)`, viết hiệu ứng theo `m.type`. Bị động viết trong `step` hoặc `damage`.
5. `game.js`: kiểm tra skill đã được cấp bằng `owns(a,i)` hoặc `has(a,i)`.
6. Skill bị động: mọi con số hiệu ứng viết là `pv(a, số)` để Thiên Nhân Hợp Nhất tăng được.
7. `game.js`: thêm số vào `def` hoặc `atk` trong `aiBuild` để máy biết dùng.

## 6. Thêm ảnh (chỗ dễ hỏng nhất)
1. `khung-hinh.js`: thêm `SRC.s46='assets/s46.png';SRC.v26='assets/v26.png';` ở cuối.
2. Khung nhân vật: `F4.push(...)` đặt ở **cuối cùng của `game.js`**, sau mọi `F4.push` khác. Chèn vào giữa sẽ làm lệch ảnh các skill cũ.
3. Lấy mốc ngay trước khi push: `const BN6=F4.length+10;` (`BN` đến `BN5` đã dùng; hàng thứ k là `BN6+k`). Mỗi khung: `[x, y, rộng, cao, tâm thân]`.
4. Trong `drawBody`:
   - Thêm `q[0]>=BN3?'46':` **trước** `q[0]>=BN2?'44':`.
   - Mọi lệnh gán `q=[...]` phải nằm **trước** dòng `const nw=...`.
5. Thêm `'46'` vào danh sách `for(const n of [...,'44'])` (tạo ảnh đổi màu cho máy).
6. Hiệu ứng: tạo `V26` giống `V25` trong `skill.js`, đặt `r.im='v26'`.
7. Cắt ảnh: giữ nét tối và vầng sáng mờ, không cắt cụt, không lấn khung bên cạnh. Ghép lên nền màu khác để soát trước khi bàn giao.

## 7. Kiểm tra trước khi bàn giao
- [ ] `node --check` cả 5 file js.
- [ ] Mở game bằng trình duyệt, bảng Console (F12) không có lỗi.
- [ ] Màn chọn skill hiện đủ hình và tên, bấm vào xem được chi tiết.
- [ ] Dùng từng skill mới trong trận, đúng hình, đúng sát thương.
- [ ] Thử vài skill cũ, đặc biệt skill thêm gần nhất: hình không bị lệch.
- [ ] Cho máy đấu nhiều trận, không treo, không lỗi.
- [ ] `git diff --stat` chỉ có file liên quan.

## 8. Mẫu giao việc
> Đọc `HUONG-DAN-CAP-NHAT.md` trước. Việc cần làm: ... Ảnh gốc gửi kèm: ...
> Không sửa gì ngoài yêu cầu. Trả về file zip đúng cấu trúc, chỉ gồm file thay đổi, và liệt kê đã làm gì, chưa thử được gì.

