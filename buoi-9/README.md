# Buổi 9 · Màn hình Modal

Trong ứng dụng **Cà phê gần tôi**, bổ sung 3 kiểu giao diện nổi trên màn hình:

- **`ConfirmModal`** (`components/ConfirmModal.tsx`): Hộp thoại xác nhận nền mờ, hộp giữa màn hình với hai nút **Hủy** và hành động xác nhận. Được dùng trong `BookingScreen` trước khi lưu lịch đặt bàn.
- **`ToastContext`** (`context/ToastContext.tsx`): Thông báo trượt từ trên xuống rồi tự ẩn sau khoảng 2,2 giây. `ToastProvider` bọc quanh `NavigationContainer` trong `App.tsx`, hiển thị `Đã đặt bàn tại <tên quán>` sau khi xác nhận đặt bàn.
- **`ActionSheet`** (`components/ActionSheet.tsx`): Bảng hành động trượt lên từ đáy màn hình khi nhấn giữ một thẻ quán (`onLongPress`) ở màn **Khám phá**, gồm 3 hành động: **Xem chi tiết**, **Đặt bàn**, **Thêm/Bỏ yêu thích**.
- **Hộp thoại hệ thống `Alert.alert`**: Nút **Xóa tất cả** ở tab **Yêu thích** (chỉ hiện khi danh sách không rỗng) gọi `Alert.alert` để xác nhận trước khi gọi `clear()` trong `FavoritesContext`.

> **Lưu ý:** `ConfirmModal`, `Toast` và `ActionSheet` chạy tốt trên cả web và điện thoại. `Alert.alert` của React Native và bộ chọn ngày giờ native chỉ hiển thị trên điện thoại (Expo Go).

## Chạy ứng dụng

```bash
cd buoi-9
npm ci
npm start
```

- **Điện thoại** — Mở bằng Expo Go tương thích với SDK 58 để kiểm tra đầy đủ cả `Alert.alert` và bộ chọn ngày giờ.
- **Trình duyệt** — Dùng `npm run web` để thử `ConfirmModal`, `Toast` và `ActionSheet` (giữ chuột khoảng nửa giây trên thẻ quán).

## Kiểm tra

```bash
npm run lint
npm run typecheck
```

1. Ở màn **Đặt bàn**, điền thông tin hợp lệ rồi bấm **Đặt bàn** → hộp xác nhận hiện. Bấm **Hủy** hoặc bấm ra ngoài → không lưu.
2. Bấm **Đặt bàn** trong hộp xác nhận → quay lại màn trước và thanh toast trượt từ trên xuống rồi tự ẩn sau khoảng 2 giây.
3. Nhấn giữ một thẻ quán ở màn **Khám phá** → `ActionSheet` trượt lên từ đáy với 3 hành động.
4. Thả tim vài quán rồi mở tab **Yêu thích** → nút **Xóa tất cả** màu đỏ xuất hiện (hộp thoại hệ thống kiểm tra trên Expo Go).
