# Buổi 8 · Thu thập đầu vào từ người dùng

Trong ứng dụng **Cà phê gần tôi**, mở chi tiết một quán rồi chọn **Đặt bàn**. Điền họ tên, số điện thoại, số người, ngày giờ và ghi chú. Công tắc **Nhắc lịch trước 30 phút** lưu tùy chọn nhắc cùng lịch đặt trong phiên ứng dụng.

Form hiện lỗi sau lần gửi đầu tiên. Họ tên sau khi bỏ khoảng trắng hai đầu phải có ít nhất 2 ký tự. Số điện thoại cần đúng 10 chữ số và bắt đầu bằng 0. Thời điểm đặt bàn được phép lệch tối đa 1 phút về quá khứ. Khi gửi thành công, ứng dụng quay về chi tiết quán và thêm lịch mới lên đầu danh sách trong tab **Tôi**.

## Chạy ứng dụng

```bash
cd buoi-8
npm ci
npm start
```

- **Điện thoại** — Mở bằng Expo Go tương thích với SDK 58. Chạm vào chip ngày hoặc giờ để chọn thời điểm. Trên iOS, chạm **Xong** để đóng bộ chọn. [Tài liệu chọn ngày giờ cho Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/date-time-picker/)
- **Trình duyệt** — Dùng `npm run web` để thử form và danh sách lịch đặt. Thời điểm mặc định là một giờ sau khi mở form.

## Kiểm tra

```bash
npm run lint
npm run typecheck
```

1. Gửi form trống để kiểm tra lỗi dưới ô họ tên và số điện thoại.
2. Nhập thông tin hợp lệ, đổi số người, thêm ghi chú và thử công tắc nhắc lịch. Gửi form để quay lại chi tiết quán.
3. Mở tab **Tôi** để kiểm tra lịch mới gồm tên quán, ngày giờ, số người và thông tin liên hệ.
