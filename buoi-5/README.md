# Buổi 5 · Hiển thị danh sách

Bài thực hành 5 — Biến màn hình Trang chủ thành danh sách quán cà phê tải dữ liệu bất đồng bộ từ API giả, hỗ trợ trạng thái đang tải, lỗi (kèm nút thử lại), tìm kiếm, lọc theo thẻ, sắp xếp và kéo để làm mới.

## Yêu cầu đã hoàn thành

- `services/api.ts`: Hàm `fetchCafes(): Promise<Cafe[]>` giả lập độ trễ mạng (`900ms`) và chú thích sẵn dòng `throw` để kiểm thử trạng thái lỗi.
- `components/Chip.tsx`: Component `Chip` tái sử dụng với trạng thái `active` cho các nút lọc tag và sắp xếp.
- `screens/HomeScreen.tsx`:
  - Quản lý 4 trạng thái dữ liệu (`loading`, `error`, `empty`, `data`) cùng `refreshing` bằng `useState`, `useCallback` và `useEffect`.
  - Hiển thị `ActivityIndicator` khi đang tải và màn hình báo lỗi kèm nút `Thử lại` khi tải thất bại.
  - Tính danh sách hiển thị `visible` bằng `useMemo` theo từ khóa `query`, tag đang chọn `tag` và kiểu sắp xếp `sortBy` (`'rating' | 'name'`).
  - Thay `ScrollView` bằng `FlatList` với `ListHeaderComponent` (ô tìm kiếm `TextInput`, hàng chip `TAGS`, hàng chip `Điểm cao` / `Tên A-Z`), `ListEmptyComponent` và `RefreshControl`.
  - Đã xóa dòng hiển thị JSON debug tạm thời ở Bước 10.

## Cách chạy

```bash
cd buoi-5
npm install
npm run typecheck
npm start
```

Hoặc chạy trực tiếp trên nền tảng cụ thể:

- `npm run android`
- `npm run ios`
- `npm run web`
