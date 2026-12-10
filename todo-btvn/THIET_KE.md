# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Triệu Quốc Bình
Lớp: KS24-CNTT2

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Thêm hạn dạng YYYY-MM-DD cho việc Todo mà vẫn giữ nguyên hành vi của lệnh cũ và dữ liệu không có hạn.
Bối cảnh: App hiện hỗ trợ add, list và done, dữ liệu tasks có id, title, done và đang không có trường due.
Ràng buộc: Chỉ sửa todo.js; dùng JavaScript Node 22 và thư viện có sẵn; không cài package; dữ liệu phải giữ nguyên khi lệnh lỗi.
Tiêu chí hoàn thành:
- `node todo.js add A --han 2026-12-20` thêm việc và in `Đã thêm #1: A (hạn 2026-12-20)`.
- `node todo.js add A --han 20-12-2026` từ chối bằng một dòng lỗi, mã 1 và không thay đổi todos.json.
- `node todo.js add A --han 2026-02-30` từ chối ngày không tồn tại bằng một dòng lỗi, mã 1.
- `node todo.js add A --han` báo thiếu ngày bằng một dòng lỗi, mã 1 và giữ nguyên dữ liệu.
- `node todo.js list` hiện `(hạn 2026-12-20)` sau tên việc có due và giữ nguyên dòng cũ của việc không có due.
- `node todo.js due 2026-12-20` chỉ lấy việc chưa xong có hạn đến ngày đó, xếp theo hạn rồi id.
- `node todo.js due 2026-12-20` đánh dấu `, quá hạn` cho hạn nhỏ hơn ngày lọc và không ghi dữ liệu.
- `node todo.js due` dùng ngày hôm nay của máy và in `Không có việc đến hạn.` khi không có kết quả.
- `node todo.js due 2026-13-40` trả một dòng lỗi, mã 1 và không thay đổi dữ liệu.
- `node todo.js list` với dữ liệu mẫu cũ không có due vẫn chạy đúng, không sập và giữ ba việc cũ.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Thêm phân tích `--han`, kiểm tra ngày, lưu due và giữ tương thích khi không có hạn | `node kiem_tra.js 1` phải đạt 10/10; `node todo.js add A --han 2026-12-20` và `node todo.js add B` chạy được | Đây là phần nền dữ liệu; làm trước để list và due có trường due để đọc |
| 2 | Cập nhật list để hiện hạn cho việc có due nhưng giữ đúng định dạng dữ liệu cũ | `node kiem_tra.js 2` phải đạt 14/14; `node todo.js list` hiện đúng dấu hạn | Bước này chỉ thay đầu ra và dùng kết quả Bước 1 làm dữ liệu đầu vào |
| 3 | Thêm lệnh due, lọc/sắp xếp, đánh dấu quá hạn và xử lý ngày mặc định | `node kiem_tra.js 3` phải đạt 20/20; `node todo.js due` chạy được mà không ghi dữ liệu | Bước cuối phụ thuộc vào due đã lưu ở Bước 1 và định dạng list ở Bước 2 |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Planning | Duyệt từng thay đổi tệp | Bước lưu dữ liệu dễ làm hỏng dữ liệu cũ nên cần xem toàn bộ diff trước khi nhận |
| 2 | Fast | Duyệt từng thay đổi tệp | Phạm vi nhỏ nhưng định dạng in cần đối chiếu chính xác với bộ kiểm tra |
| 3 | Planning | Duyệt từng thay đổi tệp | Có nhiều nhánh lọc, sắp xếp và ngày hôm nay nên cần duyệt kỹ hơn |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Ngày không hợp lệ được lưu như chuỗi thường | Dễ kiểm tra thiếu hoặc chỉ dùng regex bề mặt | Chạy `node todo.js add A --han 2026-02-30`; phải lỗi mã 1 và dữ liệu không đổi |
| `--han` bị xem như một phần tên việc | Cách phân tách args có thể nhầm vị trí cờ | Chạy `node todo.js add A --han 2026-12-20`; tên lưu phải `A`, không gồm `--han` |
| Thiếu hạn làm thay đổi dữ liệu cũ | Agent có thể thêm `due: undefined` hoặc ghi file trước khi kiểm tra | Chạy `node todo.js add A --han` và so dữ liệu trước/sau; giữ nguyên file |
| list thử truy cập due trên dữ liệu cũ | Dữ liệu cũ không có trường due nên dễ sinh lỗi | Chạy `node kiem_tra.js 2` và `node todo.js list` với todos_cu.json |
| done làm mất hoặc đổi due | Agent có thể xây lại object thay vì cập nhật task hiện có | Chạy `node todo.js done 1` rồi kiểm todos.json vẫn giữ due |
