# Buổi 4 · Điều hướng giữa các màn hình

Bài thực hành 4 — Tách dữ liệu quán cà phê ra file riêng, quản lý danh sách yêu thích dùng chung bằng React Context (`FavoritesContext`) và kết nối nhiều màn hình bằng React Navigation (Bottom Tabs + Native Stack).

## Yêu cầu đã hoàn thành

- `data/cafes.ts`: Danh sách 10 quán cà phê mẫu (`CAFES`) và danh sách thẻ (`TAGS`).
- `types.ts`: Mở rộng `Cafe` (`price`, `tags`, `lat`, `lng`, `desc`, `ratingCounts`) cùng `RootStackParamList` và `TabParamList`.
- `context/FavoritesContext.tsx`: Cung cấp `FavoritesProvider` và hook `useFavorites` (`ids`, `toggle`, `isFavorite`).
- `components/CafeCard.tsx`: Cập nhật thẻ thành `Pressable` hỗ trợ `onPress` để mở màn Chi tiết, tách biệt với nút tim `onToggleLike`.
- `screens/HomeScreen.tsx`, `screens/DetailScreen.tsx`, `screens/FavoritesScreen.tsx`, `screens/ProfileScreen.tsx`: Đầy đủ 4 màn hình với truyền tham số `cafe` qua route và đồng bộ yêu thích theo thời gian thực.
- `navigation/AppNavigator.tsx` & `App.tsx`: Gắn `ExploreStack` vào tab `Khám phá` (`headerShown: false`) cùng tab `Yêu thích` và `Tôi`, bọc trong `NavigationContainer` và `FavoritesProvider`.

## Cách chạy

```bash
cd buoi-4
npm install
npm run typecheck
npm start
```

Hoặc chạy trực tiếp trên nền tảng cụ thể:

- `npm run android`
- `npm run ios`
- `npm run web`
