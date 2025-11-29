# 🚀 Quick Start - Mock Mode Enabled

## Trạng thái hiện tại
✅ **Mock Mode đã được kích hoạt mặc định**

Ứng dụng của bạn sẽ tự động:
- Không cần đăng nhập
- Sử dụng mock user: `user_1`
- Tất cả tính năng hoạt động ngay lập tức

## Chạy ứng dụng

```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

## Sử dụng tính năng

1. **Todo Management** (`/todo`)
   - Tạo công việc mới
   - Chỉnh sửa, xóa
   - Đánh dấu hoàn thành

2. **Finance Tracker** (`/finance`)
   - Theo dõi chi tiêu
   - Tạo báo cáo
   - Quản lý danh mục

3. **Reports** (`/reports`)
   - Xem thống kê
   - Xuất dữ liệu

4. **Profile** (`/profile`)
   - Quản lý thông tin người dùng

## Database
- Tất cả data được lưu với `user_1` ID
- Sử dụng MongoDB connection đã cấu hình

## Để kích hoạt Clerk (nếu cần)

1. Xóa dòng này khỏi `.env.local`:
   ```
   NEXT_PUBLIC_DISABLE_CLERK=true
   ```

2. Khởi động lại ứng dụng

## 🎉 Sẵn sàng để sử dụng!

**Mở trình duyệt tại http://localhost:3000** và bắt đầu sử dụng ngay!