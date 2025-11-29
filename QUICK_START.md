# 🚀 Quick Start - Mock Authentication Enabled

Để bắt đầu sử dụng ứng dụng với Clerk đã được vô hiệu hóa:

## 1️⃣ Kiểm tra .env.local

Đảm bảo file `.env.local` có:
```bash
NEXT_PUBLIC_DISABLE_CLERK=true
```

## 2️⃣ Khởi động ứng dụng

```bash
yarn dev
```

## 3️⃣ Kiểm tra trạng thái

Bạn sẽ thấy trong console:
```
🔓 CLIENT AUTH: DISABLED (Mock Mode)
├── Mock User ID: user_1
├── Environment: development
└── To enable: Remove NEXT_PUBLIC_DISABLE_CLERK=true from .env.local
```

## 4️⃣ Sử dụng các tính năng

- **Todo**: Tạo/sửa/xóa todos
- **Finance**: Theo dõi chi tiêu
- **Reports**: Xem báo cáo
- **Profile**: Quản lý profile
- **Settings**: Cài đặt

Tất cả data sẽ được lưu với `user_1` ID.

## 5️⃣ Để bật lại Clerk

1. Xóa `NEXT_PUBLIC_DISABLE_CLERK=true` khỏi `.env.local`
2. Restart development server
3. Sign in với tài khoản thật

---

🎉 **Sẵn sàng để sử dụng!**

Application của bạn bây giờ đang trong **mock mode** và không cần authentication.