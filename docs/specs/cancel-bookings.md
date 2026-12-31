# Spec hủy lịch đặt phòng

Bản 0.1 là app mẫu của Session 11. App đã có thao tác hủy. Bản 0.2 bổ sung hai điều kiện từ chối và giữ nguyên các lịch đã lưu.

## Tiêu chí nghiệm thu

| Mã | Thao tác cụ thể | Kết quả cần thấy |
| --- | --- | --- |
| AC1 | Đặt Phòng Mai ngày mai từ 09:00 đến 10:00, rồi mở Lịch của tôi và xác nhận hủy. | API trả 200. Thẻ còn trong danh sách với trạng thái Đã hủy. Khung 09:00–10:00 có thể đặt lại. |
| AC2 | Mở lịch đã bắt đầu, ví dụ lịch ghi trên bản 0.1 ngày hôm qua, rồi xác nhận hủy. Với đồng hồ máy chủ 10:00, thử cả buổi bắt đầu đúng 10:00. | API trả 409 với “Không thể hủy lịch đã bắt đầu hoặc đã qua”. Web hiện thông báo và lịch vẫn Đã đặt. |
| AC3 | Mở lịch tương lai đang Đã đặt ở hai tab. Hủy ở tab thứ nhất rồi thử hủy cùng lịch ở tab chưa tải lại. | Lần hai trả 409 với “Lịch này đã được hủy”. Tab thứ hai cập nhật thẻ Đã hủy và bỏ nút hủy. Không sửa thêm dữ liệu. |
| AC4 | Tạo chuỗi 4 buổi tuần với ngày bắt đầu là thứ cùng ngày tuần trước. Chọn buổi tương lai thứ ba và bấm Hủy các buổi còn lại. | Chỉ buổi thứ ba và thứ tư đổi thành Đã hủy. Buổi đầu và buổi thứ hai vẫn Đã đặt. Nếu chọn một buổi đã bắt đầu làm mốc hủy, trả 409 và cả chuỗi giữ nguyên. |
| AC5 | Đặt lịch trên v0.1, giữ tệp SQLite, rồi dùng lại cùng tệp khi khởi động v0.2. | Lịch, tên phòng, ngày giờ và mã lịch còn nguyên. Lịch tương lai cũ có thể hủy theo AC1. |

## Phạm vi dữ liệu

Máy chủ so ngày và phút theo giờ địa phương của máy chạy máy chủ. Lịch đến đúng phút bắt đầu được xem là đã bắt đầu. Với chuỗi, chỉ cập nhật ID các buổi chưa bắt đầu từ mốc đã chọn. Không đổi schema, không xóa dòng lịch hay tạo lại cơ sở dữ liệu. Khi lịch đã hủy và đồng thời đã qua, API ưu tiên thông báo lịch đã hủy.
