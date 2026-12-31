# Buổi 10 · Cử chỉ người dùng

Trong ứng dụng **Cà phê gần tôi**, bổ sung biểu đồ đánh giá, ảnh đầu trang có dự phòng, cử chỉ vuốt để xóa và biểu tượng vector:

- **`RatingChart`** (`components/RatingChart.tsx`): Biểu đồ cột ngang 5 hàng sao (`5★` → `1★`) dựng bằng `View` từ mảng `counts` (`counts[0]` là 1 sao, `counts[4]` là 5 sao). Được hiển thị trong mục **Đánh giá** trên `DetailScreen` (ngay phía trên nút **Đặt bàn**).
- **Ảnh đầu trang có dự phòng** (`screens/DetailScreen.tsx`): Hiển thị ảnh quán từ mạng (`picsum.photos`) bo góc ở đầu `ScrollView`. Khi mất mạng hoặc ảnh lỗi (`onError`), chuyển sang ô dự phòng có biểu tượng ly cà phê (`☕`).
- **`SwipeRow`** (`components/SwipeRow.tsx`): Dùng `Animated` và `PanResponder` để cho phép vuốt sang trái (`g.dx < 0`). Thả tay quá ngưỡng (`THRESHOLD = -90`) thì hàng trượt ra ngoài và gọi `onDelete`; kéo ít hơn thì bật về vị trí ban đầu.
- **Vuốt để xóa ở tab Yêu thích** (`screens/FavoritesScreen.tsx`): Thêm gợi ý **Vuốt sang trái để xóa** và bọc mỗi `CafeCard` trong `SwipeRow` (đưa `key` lên `SwipeRow`).
- **Biểu tượng `Ionicons` & phản hồi nhấn**:
  - `CafeCard` (`components/CafeCard.tsx`): Đổi nút tim chữ `♥`/`♡` sang `Ionicons` (`heart` / `heart-outline`) và đổi `style` của `Pressable` thành hàm theo trạng thái `pressed` để thẻ mờ và co nhẹ khi nhấn.
  - `AppNavigator` (`navigation/AppNavigator.tsx`): Đổi biểu tượng emoji của 4 tab sang `Ionicons` (`compass-outline`, `map-outline`, `heart-outline`, `person-outline`).

> **Lưu ý:** Ảnh đầu trang cần kết nối mạng để tải. Trên trình duyệt có thể giữ chuột kéo ngang để thử vuốt để xóa; trên điện thoại (Expo Go) thao tác bằng ngón tay mượt hơn.

## Chạy ứng dụng

```bash
cd buoi-10
npm ci
npm start
```

- **Điện thoại** — Mở bằng Expo Go tương thích với SDK 58 để trải nghiệm vuốt để xóa mượt nhất.
- **Trình duyệt** — Dùng `npm run web` để xem ảnh, biểu đồ số sao, biểu tượng và kéo chuột thử `SwipeRow`.

## Kiểm tra

```bash
npm run lint
npm run typecheck
```

1. Mở chi tiết một quán → thấy ảnh đầu trang (hoặc ô ly cà phê nếu mất mạng) và biểu đồ 5 hàng sao dưới mục **Đánh giá**.
2. Thả tim vài quán rồi mở tab **Yêu thích** → thấy dòng **Vuốt sang trái để xóa**.
3. Kéo nhẹ một hàng sang trái rồi thả → hàng bật về vị trí cũ. Kéo quá ngưỡng rồi thả → hàng trượt ra và biến mất khỏi danh sách.
4. Nút tim và các tab dùng biểu tượng vector; nhấn giữ thẻ quán thấy thẻ mờ và co nhẹ.
