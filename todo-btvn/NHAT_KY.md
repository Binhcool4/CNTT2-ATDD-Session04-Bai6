# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Triệu Quốc Bình
- Lớp: CKS24-CNTT2
- Ngày làm: 2026-12-10

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Planning; duyệt từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 nhóm 0+1 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ đụng `todo.js`; bản diff 41 dòng thay đổi |
| Chạy thật | `node todo.js add "Gửi lịch demo" --han 2026-12-21`; `node todo.js add "Việc không hạn"`; lệnh sai ngày | Tạo đúng việc có hạn, việc không hạn; ngày sai in một dòng lỗi |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không có dòng khác nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| `--han` được tách khỏi tên đúng vị trí cuối | Giữ | Thuật toán kiểm tra cờ và phần tên tránh lưu cờ vào tên |
| Ngày sai định dạng hoặc không tồn tại không ghi dữ liệu | Giữ | Kiểm tra trước khi load/ghi dữ liệu nên dữ liệu không đổi |
| Việc không có hạn không có trường due | Giữ | Giữ cấu trúc dữ liệu cũ để tương thích |
| Không thấy chỗ hỏng | Giữ | 10/10 test, chạy thật và bản lưu đều phù hợp |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast; duyệt từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 nhóm 0+1+2 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js`; 2 dòng thêm, 1 dòng sửa |
| Chạy thật | `node todo.js add A --han 2026-12-20`; `node todo.js done 1`; `node todo.js list` | Việc có hạn hiện đúng cả khi chưa xong và sau khi done |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không có dòng khác nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Việc có hạn hiện hậu tố ngay sau tên | Giữ | Dòng list khớp mẫu ` (hạn <ngày>)` |
| Việc không có hạn giữ đúng mẫu cũ | Giữ | Không thêm chuỗi hạn khi t.due không tồn tại |
| done không làm mất due | Giữ | Lệnh chỉ cập nhật done và dữ liệu kiểm tra vẫn giữ due |
| Không thấy chỗ hỏng | Giữ | 14/14 test và hai bản lưu giống nhau |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Planning; duyệt từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 nhóm 0+1+2+3 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js`; 36 dòng thêm, 2 dòng sửa |
| Chạy thật | `node todo.js add "Nộp báo cáo" --han 2026-12-18`; `node todo.js add "Họp nhóm" --han 2026-12-20`; `node todo.js due 2026-12-20` | Lọc đúng hai việc; báo quá hạn cho việc 2026-12-18 |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không có dòng khác nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Lọc loại việc đã xong và không có due | Giữ | Điều kiện !done và t.due đúng dữ liệu |
| Sắp xếp theo hạn rồi id | Giữ | sort localeCompare theo due, sau đó id |
| due không ghi dữ liệu | Giữ | due chỉ đọc data và không gọi save |
| Ngày ngoài lịch bị từ chối | Giữ | dùng chung kiểm tra ngày hợp lệ của add |
| Không thấy chỗ hỏng khác ngoài bộ test | Giữ | 20/20 test và chạy thật đều đạt |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
