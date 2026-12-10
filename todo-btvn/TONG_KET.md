# Tổng kết

Họ tên: Chưa cung cấp
Lớp: Chưa cung cấp

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không; chỉ `todo.js` và nhật ký |
| 2 | 1 | 0 | 14/14 | 14/14 | Không; chỉ `todo.js` và nhật ký |
| 3 | 1 | 0 | 20/20 | 20/20 | Không; chỉ `todo.js` và nhật ký |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên rỗng khi chỉ truyền `--han` | `node todo.js add --han 2026-12-20` | `Tên việc không được rỗng.`; mã thoát 1 | Giữ, vì tên rỗng vi phạm hợp đồng cũ và dữ liệu không thay đổi |
| Năm nhuận hợp lệ và năm không nhuận | `node todo.js add "Ngày nhuận" --han 2024-02-29`; `node todo.js add "Ngày sai nhuận" --han 2025-02-29` | Ngày 2024-02-29 được lưu và hiển thị; 2025-02-29 báo không có thật, mã 1 | Giữ, vì xác thực lịch phải kiểm cả ngày nhuận chứ không chỉ đúng regex |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Ngày không hợp lệ được lưu như chuỗi thường | Có xảy ra | Đã bị phát hiện bằng `node kiem_tra.js 1`; 2026-02-30 trả lỗi và dữ liệu giữ nguyên |
| `--han` bị xem như phần tên việc | Có xảy ra nếu chưa tách | Đã phát hiện bằng `node kiem_tra.js 1` và chạy thật `node todo.js add A --han 2026-12-20` |
| Thiếu hạn làm thay đổi dữ liệu cũ | Có xảy ra nếu validate sau ghi | Đã phát hiện bằng `node kiem_tra.js 1`; thiếu giá trị không thay đổi file |
| list truy cập due trên dữ liệu cũ và làm sập app | Không xảy ra | Kiểm tra `node kiem_tra.js 2` với todos_cu.json; dữ liệu cũ vẫn in ba dòng |
| done làm mất hạn | Không xảy ra | Kiểm tra `node kiem_tra.js 2` sau `done 1`; due vẫn còn |

Rủi ro không đoán trước: Một tên việc có thể đứng ngay sát cờ `--han` hoặc cờ bị theo sau thêm tham số; cách xử lý trước khi ghi phải tránh coi cả cụm đó là tên hoặc ngày hợp lệ. Bộ test không có trường này, nhưng tôi đã giới hạn `--han` ở cuối và kiểm tra số tham số của due.

## 4. Một lần "đã xong" nhưng chưa đúng

Kể một lần agent báo xong (hoặc bạn tưởng đã xong) mà kiểm ra chưa đúng hoặc làm thừa: bạn thấy qua nguồn nào (bộ kiểm tra, diff hay chạy thật), và nếu chỉ đọc lời agent thì có phát hiện không.

Tại mốc đầu, tôi từng thấy dòng `7/20 tình huống đạt.` và có thể hiểu nhầm app đã gần xong. Kiểm bằng `node kiem_tra.js` cho thấy 7/20 chỉ là nhóm lệnh cũ; các dòng HỎNG ở nhóm add/list/due mới là phần chưa hoàn thành. Chỉ sau khi đọc từng nhóm HỎNG và chạy lại từng bước, bản mới mới thực sự đạt 20/20. Nếu chỉ đọc lời tự xưng hoàn thành thì không phát hiện điều này.

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Tôi sẽ giữ khung tổng 8 đến 10 gạch thay vì tối thiểu 6 để dữ liệu cũ và sai ngày có trường hợp bắt buộc rõ hơn.
2. Tôi sẽ tách thêm một bước kiểm dữ liệu bằng bản lưu ngay sau bước add thay vì chỉ kiểm tại bước cuối, vì thay đổi dữ liệu là rủi ro khó phát hiện qua đầu ra.
3. Tôi sẽ chạy bộ test từng bước ngay sau lời báo "đã xong" rồi mới ghi nhật ký, thay vì ghi nhật ký trước và chạy test sau.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
git --no-pager log --oneline
6c1cf18 Bước 3: lệnh due
c119603 Yêu cầu bước 3
0468e6c Bước 2: list hiện hạn
b0a8034 Yêu cầu bước 2
ac3e51e Bước 1: add có hạn
be586bf Yêu cầu bước 1
3c3a5d8 Thiết kế: hạn của việc
5a89260 Điểm xuất phát

node kiem_tra.js
20/20 tình huống đạt.
```
