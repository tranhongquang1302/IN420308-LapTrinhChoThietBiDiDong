# Buổi 3 · Flexbox và bố cục

Bài thực hành 3 — Xây dựng hệ thống design tokens dùng chung (`theme.ts`), bố cục Flexbox 3 cột cho `CafeCard` (avatar, thông tin + huy hiệu rating, nút tim) và lưới responsive 1 cột / 2 cột theo kích thước màn hình.

## Yêu cầu đã hoàn thành

- Tạo `theme.ts` với các token `colors`, `space`, `radius` dùng chung cho toàn ứng dụng.
- Cập nhật `components/CafeCard.tsx`:
  - Hỗ trợ prop `style?: StyleProp<ViewStyle>`.
  - Bố cục hàng ngang gồm avatar vuông bo góc (`56x56`), khối thông tin (`flex: 1`) với huy hiệu `★ rating` dạng pill và nút tim (`hitSlop={12}`, màu xám khi chưa thích và màu đỏ khi đã thích).
- Cập nhật `App.tsx`:
  - Header dạng hàng ngang với tiêu đề và huy hiệu đếm số quán đã thích (`♥ n`).
  - Bổ sung quán thứ 4 (`Nắng Sớm`) vào `CAFES`.
  - Dùng `useWindowDimensions()` để tự động chuyển bố cục thẻ giữa 1 cột (`width < 600`) và 2 cột (`width >= 600`) với `flexWrap: 'wrap'` và `gap`.

## Cách chạy

```bash
cd buoi-3
npm install
npm run typecheck
npm start
```

Hoặc chạy trực tiếp trên nền tảng cụ thể:

- `npm run android`
- `npm run ios`
- `npm run web`
