# Bảng kiểm bản 0.2

- **Bản đã kiểm** là commit mang tag `v0.2`. Mã ứng dụng của bản quay video được dựng từ `7d6fe0e`.
- **Bản chạy** bằng `npm start` ở máy local. [Video kiểm chứng](https://github.com/AI-Driven-MaiSonViet/CNTT1_AIDD_Session12_BTVN/releases/download/v0.2/demo-v0.2.mp4).

## Đỏ rồi xanh

| Task | Test đỏ và lý do | Kết quả xanh | Diff test trong bước Xanh |
| --- | --- | --- | --- |
| 1 | Hủy lịch hôm qua, hủy đúng phút bắt đầu và hủy chuỗi từ mốc đã qua đều trả 200 thay vì 409. [Log đỏ](red-1.txt) | 11/11. [Log xanh](green-1.txt) | Trống |
| 2 | Hủy lịch lần hai và lấy buổi đã hủy làm mốc đều trả 200 thay vì 409. [Log đỏ](red-2.txt) | 13/13. [Log xanh](green-2.txt) | Trống |

## Thử bỏ quy tắc

Bỏ tạm điều kiện từ chối hủy lại. Hai test “tab cũ không thể hủy lại lịch tương lai” và “buổi đã hủy không thể làm mốc để hủy tiếp cả chuỗi” cùng trượt trong [log đột biến](mutation-cancel-again.txt). Sau `git restore -- server/index.js`, [bộ test qua 13/13](release-tests.txt) và [build thành công](release-build.txt).

## Thử trên trình duyệt

| Tiêu chí | Kết quả ở máy | Trên mạng |
| --- | --- | --- |
| AC1 | Hủy lịch Phòng Mai ngày 01/01/2027. Thẻ còn và hiện Đã hủy. Đặt lại Phòng Mai cùng ngày, cùng khung 09:00–10:00 thành công. [Ảnh](08-future-cancelled.jpg) | Video |
| AC2 | Hủy lịch 30/12/2026 trả thông báo từ chối. Thẻ vẫn Đã đặt. Mốc đúng 10:00 được kiểm bằng test với đồng hồ cố định. [Ảnh](06-past-denied.jpg) | Video |
| AC3 | Tab cũ gửi hủy lần hai, thấy “Lịch này đã được hủy”. Thẻ hiện Đã hủy và không còn nút hủy. [Ảnh](10-stale-denied.jpg) | Video |
| AC4 | Chọn 24/12/2026 làm mốc bị từ chối và giữ bốn buổi. Chọn buổi 07/01/2027 thì chỉ buổi 07/01 và 14/01 chuyển Đã hủy. [Ảnh](17-series-after.jpg) | Video |
| AC5 | Hai lịch mới tạo ở v0.1 vẫn mở được ở v0.2 khi khởi động với cùng SQLite. Lịch tương lai ID 4 hủy được, lịch đã qua ID 5 vẫn còn nguyên. [Ảnh](04-v02-existing.jpg) | Video |

## Dữ liệu từ bản 0.1

Dùng cùng tệp SQLite khi dừng và bật lại máy chủ. Không chạy dữ liệu mẫu mới giữa hai lần khởi động. Tệp không có trong repo.

## Cách quay lại bản 0.1

Dừng tiến trình v0.2, sao lưu SQLite, dựng tag `v0.1` trong một worktree mới và khởi động với cùng `DB_PATH`. Xem [hướng dẫn](../deploy.md).
