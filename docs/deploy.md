# Chạy và nâng cấp bản đặt phòng

## Chạy bản phát hành

Dùng Node.js 22.13 trở lên. Từ repo, lấy đúng bản phát hành và dựng giao diện:

```bash
git switch --detach v0.2
npm ci
npm test
npm run build
npm start
```

Máy chủ mặc định phục vụ API và thư mục `dist/` trên cổng 5191. Đặt `PORT` nếu máy chủ yêu cầu cổng khác. Kiểm `GET /api/health` trả `{"ok":true}`, rồi mở **Đặt phòng** và **Lịch của tôi**.

## Dữ liệu trên máy chủ

Nếu đưa lên một máy chủ Node có ổ lưu bền, đặt `DB_PATH` thành đường dẫn tuyệt đối của tệp SQLite trên ổ đó. Tiến trình Node cần quyền ghi vào thư mục. Dùng HTTPS cho địa chỉ công khai và chỉ đưa dữ liệu thử nghiệm lên môi trường demo. Máy chủ phục vụ cả giao diện và API từ cùng một địa chỉ.

Khi nâng cấp từ 0.1, dừng máy chủ, sao lưu tệp SQLite rồi chạy bản mới với cùng giá trị `DB_PATH`. Mở Lịch của tôi để kiểm lịch cũ. Không thêm tệp DB vào Git.

## Quay lại 0.1

Dừng dịch vụ 0.2 và giữ bản sao tệp dữ liệu hiện tại. Tạo một worktree riêng tại tag `v0.1`, chạy `npm ci` và `npm run build` ở đó, rồi chạy `npm start` với cùng `DB_PATH`. Phiên bản 0.1 đọc được dữ liệu hiện tại vì 0.2 dùng cùng schema. Hai quy tắc từ chối mới chỉ có ở 0.2.

## Cách bàn giao bản này

Đề cho phép nộp video khi chưa có địa chỉ chạy công khai. Bản này chạy bằng `npm start` trên máy cục bộ và có video mô tả toàn bộ lượt thử qua giao diện. Không có URL triển khai trực tuyến để kiểm riêng.
