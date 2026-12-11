# Buổi 2 · Ứng dụng Native và React cơ bản

Bài thực hành 2 — Tách thẻ quán cà phê thành component tái sử dụng (`CafeCard`), truyền dữ liệu qua `props` có khai báo TypeScript (`Cafe`) và quản lý trạng thái yêu thích bằng `useState`.

## Yêu cầu đã hoàn thành

- Chuyển khung chính của `App.tsx` sang `ScrollView` (`contentContainerStyle={styles.container}`) để hỗ trợ cuộn khi danh sách dài.
- Khai báo `interface Cafe` trong `types.ts`.
- Tạo component `components/CafeCard.tsx` nhận `cafe`, `liked`, `onToggleLike` qua `CafeCardProps` và định dạng thẻ bằng `StyleSheet`.
- Hiển thị danh sách 3 quán cà phê từ mảng `CAFES` bằng `.map(...)` với `key={cafe.id}`.
- Quản lý danh sách ID đã thích bằng `useState<string[]>` (`likedIds`), cập nhật biểu tượng `♡` / `♥` và bộ đếm `Đã thích: n` khi bấm tim.

## Cách chạy

```bash
cd buoi-2
npm install
npm run typecheck
npm start
```

Hoặc chạy trực tiếp trên nền tảng cụ thể:

- `npm run android`
- `npm run ios`
- `npm run web`
