# Đặt phòng họp · Buổi 12 · v0.2

[Video kiểm chứng bản chạy bằng npm start](https://github.com/AI-Driven-MaiSonViet/CNTT1_AIDD_Session12_BTVN/releases/download/v0.2/demo-v0.2.mp4)

Bản này dùng video kiểm chứng theo phương án của đề. Chưa xác minh được môi trường Node.js có ổ lưu bền cho SQLite để cung cấp địa chỉ chạy công khai. Video ghép các khung hình ghi trực tiếp khi thao tác trên web ở bản 0.1 và bản 0.2.

Bản 0.2 từ chối hủy lịch đã bắt đầu hoặc đã hủy, giữ lịch trong cơ sở dữ liệu và trả lại khung giờ khi hủy hợp lệ. Giao diện có ba mục **Đặt phòng**, **Phòng họp**, **Lịch của tôi**.

## Chạy tại máy

Cần Node.js 22.13 trở lên.

```bash
npm ci
npm test
npm run build
npm start
```

Mở `http://localhost:5191`. Xem cách giữ dữ liệu và quay lại phiên bản trước trong [hướng dẫn triển khai](docs/deploy.md).

## Bằng chứng

- [Tiêu chí nghiệm thu](docs/specs/cancel-bookings.md)
- [Plan hai vòng TDD](docs/plans/cancel-bookings.md)
- [Nhật ký giao việc](docs/delegation-log.md)
- [Bảng kiểm, ảnh web và các lần chạy test](docs/evidence/verification.md)
