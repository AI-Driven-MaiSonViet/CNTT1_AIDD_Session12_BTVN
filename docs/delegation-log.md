# Nhật ký giao việc · bản 0.2

Codex thực hiện từ yêu cầu “Hãy làm buổi 12” và đề LMS. Bảng ghi các bước Codex đã làm và kết quả tự kiểm, gồm điều kiện Đỏ, Xanh và kiểm cuối.

| Task | Lời giao tóm tắt | Codex làm gì | Kiểm bằng cách nào | Chỗ làm lệch, xử lý | Commit |
| --- | --- | --- | --- | --- | --- |
| Plan | Chốt ít nhất bốn tiêu chí, chia 2–4 task TDD, giữ dữ liệu cũ. | Viết 5 tiêu chí, chia hai vòng kiểm thời điểm và hủy lại. | Đối chiếu tiêu chí với test API và thao tác web. | Giải nghĩa rõ hủy từ một mốc đã qua và thứ tự ưu tiên lỗi. | `ed7157c` |
| Task 1 Đỏ | Chỉ viết test giờ bắt đầu và phạm vi chuỗi. | Thêm ba test dùng SQLite tạm và đồng hồ cố định trong tiến trình máy chủ. | Chạy `npm test`; 8 qua, 3 lỗi. Diff mã ứng dụng trống. | Mỗi test đỏ vì nhận 200 thay vì 409, không phải vì lỗi tải mã. | `9e25a36` |
| Task 1 Xanh | Cho test Task 1 qua và giữ test nguyên vẹn. | Chặn lịch đã bắt đầu, cập nhật đúng các ID đủ điều kiện và đóng hộp xác nhận khi từ chối để nhìn thấy lỗi. | 11/11 qua. `git diff -- tests` trống. | Lỗi đặt ở phần danh sách trước đó có thể nằm dưới hộp xác nhận, nên đóng hộp sau khi nhận lỗi. | `2e515e9` |
| Task 2 Đỏ | Chỉ viết test hủy lại từ tab cũ. | Thêm test gọi lại lịch lẻ và dùng sai mốc của chuỗi. | 11 qua, 2 lỗi. Diff mã ứng dụng trống. | Cả hai lỗi do mã 200 cũ khi cần 409. | `44b33d9` |
| Task 2 Xanh | Chặn hủy lần hai và đồng bộ trạng thái trên web. | Trả 409 cùng mã lỗi riêng và cập nhật thẻ trên tab cũ. | 13/13 qua. `git diff -- tests` trống. | Kiểm lỗi riêng để không tự đổi thẻ khi API từ chối vì lịch đã bắt đầu. | `7d6fe0e` |
| Thử test | Bỏ tạm từ chối hủy lại, chạy rồi khôi phục. | Bỏ riêng điều kiện đã hủy, không sửa test. | Hai test hủy lại đỏ. `git restore -- server/index.js` rồi chạy 13/13 xanh. | Đột biến không có trong commit nào. | Từ `7d6fe0e` |
| Kiểm web và phát hành | Thử cả chấp nhận, từ chối và dữ liệu từ 0.1. | Đặt hai lịch ở 0.1, chạy 0.2 với cùng DB, kiểm hai tab và chuỗi bốn buổi. | So trạng thái thẻ, thử đặt lại khung giờ, chạy test và build. | Chưa có ổ lưu bền để chạy bản online, dùng video theo đề. | Tag `v0.2` |
