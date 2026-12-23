# Buổi 6 · Hiển thị tiến độ

Bài thực hành 6 — Nâng cấp màn hình Trang chủ để tải dữ liệu theo từng trang (`PAGE_SIZE = 4`), hiển thị khung chờ nhấp nháy (`SkeletonCard`), thanh tiến độ phần trăm (`ProgressBar`) và băng chuyền các quán nổi bật (`FeaturedCarousel` kèm `PaginationDots`).

## Yêu cầu đã hoàn thành

- `services/api.ts`: Giữ nguyên `fetchCafes` và bổ sung `CafePage`, `PAGE_SIZE = 4`, hàm `fetchCafesPage(page)` giả lập độ trễ `700ms` mỗi trang.
- `components/ProgressBar.tsx`: Thanh tiến độ xác định (`value` từ `0` đến `1`) chạy mượt bằng `Animated.timing`.
- `components/SkeletonCard.tsx`: Khung xám mô phỏng `CafeCard` nhấp nháy bằng `Animated.loop` (có `cleanup` dừng hiệu ứng khi unmount).
- `components/PaginationDots.tsx`: Dãy chấm chỉ báo trang hiện tại của băng chuyền.
- `components/FeaturedCarousel.tsx`: Danh sách ngang `FlatList` bật `pagingEnabled`, cập nhật chấm qua `onMomentumScrollEnd`, hiển thị 4 quán điểm cao nhất.
- `screens/HomeScreen.tsx`:
  - Tải tuần tự từng trang bằng `fetchCafesPage`, cập nhật danh sách và `progress` ngay sau mỗi trang.
  - Thay `ActivityIndicator` bằng 4 `SkeletonCard` khi đang chờ trang đầu.
  - Hiển thị `ProgressBar` kèm phần trăm khi `progress < 1` và `FeaturedCarousel` trong `ListHeaderComponent`.
  - Đã xóa dòng hiển thị JSON debug tạm thời ở Bước 3.

## Cách chạy

```bash
cd buoi-6
npm install
npm run typecheck
npm start
```

Hoặc chạy trực tiếp trên nền tảng cụ thể:

- `npm run android`
- `npm run ios`
- `npm run web`
