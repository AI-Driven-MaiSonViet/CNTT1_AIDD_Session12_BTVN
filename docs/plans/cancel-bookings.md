# Plan hủy lịch đặt phòng theo TDD

**Spec** [Quy tắc hủy lịch](../specs/cancel-bookings.md)

## Task 1 · Thời điểm bắt đầu và phạm vi chuỗi

- Viết test API cho AC1, AC2, AC4. Cố định đồng hồ trong tiến trình máy chủ test bằng fixture của suite. Một test ghép lịch tương lai được hủy với lịch hôm qua bị từ chối, một test kiểm đúng phút bắt đầu, một test kiểm mốc đã qua và mốc tương lai trong cùng chuỗi.
- Đỏ chạy `npm test`, lưu `docs/evidence/red-1.txt`, commit test và log. Bản 0.1 trả 200 cho lịch đã bắt đầu.
- Xanh bổ sung điều kiện thời điểm, chỉ cập nhật các ID hợp lệ, làm hiện thông báo khi xác nhận thất bại. Chạy `npm test`, ghi `green-1.txt`; `git diff -- tests` rỗng.
- Trên web kiểm hủy lịch hôm qua, lịch ngày mai, và hủy tiếp một chuỗi từ buổi thứ ba. Dùng một tệp DB qua hai phiên bản để kiểm AC5.

## Task 2 · Hủy lại từ tab cũ

- Viết test API AC3 cho lịch lẻ và chuỗi. Gửi hai yêu cầu trên cùng một ID và so cả trạng thái bản ghi trước, sau lần thứ hai.
- Đỏ chạy `npm test`, lưu `docs/evidence/red-2.txt`, commit test và log. Sau Task 1, lịch tương lai đã hủy vẫn trả 200 khi gọi lần nữa.
- Xanh chặn yêu cầu hủy lặp, trả 409 và mã lỗi ổn định cho web cập nhật thẻ của tab cũ. Chạy `npm test`, ghi `green-2.txt`; `git diff -- tests` rỗng.
- Trên web mở cùng lịch ở hai tab, hủy tại tab thứ nhất rồi xác nhận lần nữa ở tab cũ. Thử bỏ tạm điều kiện từ chối và xác nhận suite đỏ trước khi khôi phục.
