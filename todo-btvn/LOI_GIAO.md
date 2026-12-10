# Lời giao cho từng bước

Họ tên: Triệu Quốc Bình
Lớp: KS24-CNTT2

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Hoàn thiện `add` để hỗ trợ cờ `--han` ở cuối lệnh và lưu hạn trong todos.json.
Bối cảnh: Thiết kế đã chia tính năng thành ba bước. Bản dựng hiện thêm việc, list và done nhưng chưa nhận diện ngày hoặc lưu trường due.
Ràng buộc: Chỉ sửa logic `add` trong todo.js; giữ nguyên lệnh add không cờ; không đổi dữ liệu khi ngày sai hoặc thiếu giá trị.
Tiêu chí hoàn thành:
- `node todo.js add A --han 2026-12-20` in đúng chuỗi thông báo và lưu `due: "2026-12-20"` trong todos.json.
- `node todo.js add Gửi lịch demo --han 2026-12-21` lấy đúng tên nhiều từ đứng trước `--han`.
- `node todo.js add A --han 20-12-2026` trả mã 1, in một dòng lý do và không thay đổi todos.json.
- `node todo.js add A --han 2026-02-30` trả mã 1, in một dòng lý do và không thay đổi todos.json.
- `node todo.js add A --han` trả mã 1, in một dòng lý do và không thay đổi todos.json.
```

## Bước 2

```text
Mục tiêu: Cập nhật `list` để hiện hạn sau tên của việc có trường due.
Bối cảnh: Bước 1 đã hoàn thành; `add` lưu due cho ngày hợp lệ và lệnh không có `--han` vẫn lưu/ in như bản cũ.
Ràng buộc: Chỉ thay phần đầu ra của list và các chỗ truy cập dữ liệu liên quan; dữ liệu cũ không có due phải không gây lỗi.
Tiêu chí hoàn thành:
- `node todo.js add A --han 2026-12-20` rồi `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)`.
- `node todo.js add A --han 2026-12-20` rồi `node todo.js done 1` rồi `node todo.js list` in `#1 [x] A (hạn 2026-12-20)`.
- `node todo.js add B` rồi `node todo.js list` giữ dòng `#1 [ ] B` không thêm hạn.
- `node todo.js list` với dữ liệu mẫu không có due in đúng ba dòng của hợp đồng cũ.
```

## Bước 3

```text
Mục tiêu: Thêm lệnh `due` để lọc, sắp xếp và báo việc đến hạn mà không ghi dữ liệu.
Bối cảnh: Bước 1 đã lưu due và Bước 2 đã hiện due trong list. Dữ liệu cũ không có due vẫn được load bình thường.
Ràng buộc: Chỉ thêm logic due và các hàm ngày hỗ trợ; không ghi todos.json; xử lý ngày sai bằng một dòng lỗi và mã 1.
Tiêu chí hoàn thành:
- `node todo.js due 2026-12-20` in việc chưa xong có due <= ngày đó, xếp theo due tăng dần rồi id tăng dần.
- `node todo.js due 2026-12-20` thêm `, quá hạn` khi due nhỏ hơn ngày lọc và không thêm dấu quá hạn khi due bằng ngày lọc.
- `node todo.js due 2026-12-31` bỏ việc đã xong và việc không có due khỏi kết quả.
- `node todo.js due 2026-12-01` in `Không có việc đến hạn.` và thoát mã 0 khi không có kết quả.
- `node todo.js due` dùng ngày hôm nay của máy; ngày sai như `node todo.js due abc` trả mã 1 và một dòng lỗi.
```
