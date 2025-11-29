# Tạm thời ẩn Clerk Authentication

Để sử dụng ứng dụng mà không cần đăng nhập (phù hợp cho development/testing):

## Cách 1: Sử dụng Environment Variable (Khuyên nghị)

1. Mở file `.env.local` (tạo nếu chưa có)
2. Thêm dòng sau:
   ```
   NEXT_PUBLIC_DISABLE_CLERK=true
   ```
3. Khởi động lại development server:
   ```bash
   yarn dev
   ```

## Cách 2: Tùy chọn Mock User ID (Optional)

Bạn có thể tùy chọn mock user ID bằng cách thêm:

```
NEXT_PUBLIC_DISABLE_CLERK=true
NEXT_PUBLIC_MOCK_USER_ID=custom_user_123
```

## Cách 3: Hoàn toàn vô hiệu hóa (Production Mode)

Để sử dụng Clerk authentication (production mode), đảm bảo:

1. Không có `NEXT_PUBLIC_DISABLE_CLERK=true` trong `.env.local`
2. Có `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` hợp lệ
3. Xóa hoặc comment dòng disable trong `.env.local`

## Kiểm tra trạng thái

Khi bật mode mock, bạn sẽ thấy trong console:

```
🔓 Clerk Authentication DISABLED - Using mock user: user_1
```

Khi Clerk được kích hoạt:

```
🔐 AUTHENTICATION STATUS: ENABLED (Clerk)
```

## Lưu ý quan trọng

- **Development**: Mock mode非常适合 cho development và testing
- **Production**: Luôn sử dụng Clerk authentication thật
- **Data**: Mock mode sử dụng data cục bộ, không sync với database thật
- **Security**: Không bao giờ sử dụng mock mode trong production

## Troubleshooting

**Không hoạt động?**
1. Kiểm tra xem có đúng file `.env.local` không
2. Đảm bảo biến môi trường được viết hoa đúng
3. Khởi động lại server sau khi thay đổi
4. Kiểm tra console output

**Muốn chuyển về Clerk?**
1. Xóa dòng `NEXT_PUBLIC_DISABLE_CLERK=true` khỏi `.env.local`
2. Khởi động lại server
3. Trang sign-in sẽ xuất hiện trở lại