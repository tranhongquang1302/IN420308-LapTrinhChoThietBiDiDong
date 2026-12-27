# Buổi 7 · Định vị và bản đồ

Ứng dụng **Cà phê gần tôi** xin quyền truy cập vị trí khi mở. Khi lấy được tọa độ, màn hình **Khám phá** hiển thị khoảng cách đường chim bay đến từng quán bằng công thức Haversine và cho phép xếp quán gần nhất lên đầu bằng chip **Gần tôi**.

## Chạy ứng dụng

```bash
cd buoi-7
npm ci
npm start
```

- **Điện thoại** — Quét mã QR bằng Expo Go tương thích với SDK 58. Mở tab **Bản đồ**, chạm vào ghim của quán rồi chạm vào bong bóng để mở trang chi tiết. Bản đồ hiển thị chấm vị trí khi có quyền. Khi thiếu tọa độ, bản đồ mở ở Cao Lãnh và có thông báo nếu ứng dụng không lấy được vị trí. [Tài liệu react-native-maps cho Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/map-view/)
- **Trình duyệt** — Chạy `npm run web` và cho phép truy cập vị trí để kiểm tra số km và chip **Gần tôi**. Tab **Bản đồ** hiện hướng dẫn mở bằng Expo Go.

## Kiểm tra

```bash
npm run lint
npm run typecheck
```
