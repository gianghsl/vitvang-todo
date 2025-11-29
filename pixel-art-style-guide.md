# Hướng Dẫn Style Pixel Art

## Tổng Quan

Dự án này sử dụng hệ thống style kép với hai chế độ: `normal` và `pixel`. Style pixel art được thiết kế để tạo ra giao diện retro với các đặc điểm đặc trưng của game 8-bit.

## Hệ Thống Màu Sắc

### Màu Sắc Light Mode (Sáng)

```css
/* Màu nền chính */
--color-background: 0 0% 100%; /* Trắng (#FFFFFF) */

/* Màu chữ chính */
--color-foreground: 222.2 84% 4.9%; /* Đen gần (#0A0A0A) */

/* Màu thẻ */
--color-card: 0 0% 100%; /* Trắng (#FFFFFF) */
--color-card-foreground: 222.2 84% 4.9%; /* Đen gần (#0A0A0A) */

/* Màu chính (Primary) */
--color-primary: 221.2 83.2% 53.3%; /* Xanh dương (#3B82F6) */
--color-primary-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu phụ (Secondary) */
--color-secondary: 210 40% 96%; /* Xám nhạt (#F3F4F6) */
--color-secondary-foreground: 222.2 47.4% 11.2%; /* Xám đậm (#1F2937) */

/* Màu nhạt (Muted) */
--color-muted: 210 40% 96%; /* Xám nhạt (#F3F4F6) */
--color-muted-foreground: 215.4 16.3% 46.9%; /* Xám trung bình (#6B7280) */

/* Màu nhấn (Accent) */
--color-accent: 210 40% 96%; /* Xám nhạt (#F3F4F6) */
--color-accent-foreground: 222.2 47.4% 11.2%; /* Xám đậm (#1F2937) */

/* Màu hủy (Destructive) */
--color-destructive: 0 84.2% 60.2%; /* Đỏ (#EF4444) */
--color-destructive-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu viền */
--color-border: 214.3 31.8% 91.4%; /* Xám rất nhạt (#E5E7EB) */
--color-input: 214.3 31.8% 91.4%; /* Xám rất nhạt (#E5E7EB) */
--color-ring: 221.2 83.2% 53.3%; /* Xanh dương (#3B82F6) */
```

### Màu Sắc Dark Mode (Tối)

```css
/* Màu nền chính */
--color-background: 222.2 84% 4.9%; /* Đen gần (#0A0A0A) */

/* Màu chữ chính */
--color-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu thẻ */
--color-card: 222.2 84% 4.9%; /* Đen gần (#0A0A0A) */
--color-card-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu chính (Primary) */
--color-primary: 217.2 91.2% 59.8%; /* Xanh dương sáng (#60A5FA) */
--color-primary-foreground: 222.2 47.4% 11.2%; /* Xám đậm (#1F2937) */

/* Màu phụ (Secondary) */
--color-secondary: 217.2 32.6% 17.5%; /* Xám đậm (#1F2937) */
--color-secondary-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu nhạt (Muted) */
--color-muted: 217.2 32.6% 17.5%; /* Xám đậm (#1F2937) */
--color-muted-foreground: 215 20.2% 65.1%; /* Xám trung bình (#9CA3AF) */

/* Màu nhấn (Accent) */
--color-accent: 217.2 32.6% 17.5%; /* Xám đậm (#1F2937) */
--color-accent-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu hủy (Destructive) */
--color-destructive: 0 62.8% 30.6%; /* Đỏ đậm (#991B1B) */
--color-destructive-foreground: 210 40% 98%; /* Trắng gần (#FAFAFA) */

/* Màu viền */
--color-border: 217.2 32.6% 17.5%; /* Xám đậm (#1F2937) */
--color-input: 217.2 32.6% 17.5%; /* Xám đậm (#1F2937) */
--color-ring: 217.2 91.2% 59.8%; /* Xanh dương sáng (#60A5FA) */
```

### Màu Sắc Sidebar

```css
/* Light Mode */
--sidebar: hsl(240 5.9% 10%); /* Đen (#1A1A1A) */
--sidebar-foreground: hsl(240 4.8% 95.9%); /* Trắng gần (#F5F5F5) */
--sidebar-primary: hsl(224.3 76.3% 48%); /* Xanh dương (#2563EB) */
--sidebar-primary-foreground: hsl(0 0% 100%); /* Trắng (#FFFFFF) */
--sidebar-accent: hsl(240 3.7% 15.9%); /* Xám đậm (#262626) */
--sidebar-accent-foreground: hsl(240 4.8% 95.9%); /* Trắng gần (#F5F5F5) */
--sidebar-border: hsl(240 3.7% 15.9%); /* Xám đậm (#262626) */
--sidebar-ring: hsl(217.2 91.2% 59.8%); /* Xanh dương sáng (#60A5FA) */

/* Dark Mode */
--sidebar: hsl(240 5.9% 10%); /* Đen (#1A1A1A) */
--sidebar-foreground: hsl(240 4.8% 95.9%); /* Trắng gần (#F5F5F5) */
--sidebar-primary: hsl(224.3 76.3% 48%); /* Xanh dương (#2563EB) */
--sidebar-primary-foreground: hsl(0 0% 100%); /* Trắng (#FFFFFF) */
--sidebar-accent: hsl(240 3.7% 15.9%); /* Xám đậm (#262626) */
--sidebar-accent-foreground: hsl(240 4.8% 95.9%); /* Trắng gần (#F5F5F5) */
--sidebar-border: hsl(240 3.7% 15.9%); /* Xám đậm (#262626) */
--sidebar-ring: hsl(217.2 91.2% 59.8%); /* Xanh dương sáng (#60A5FA) */
```

## Font Chữ

### Font Normal Style
```css
font-family: '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif';
```

### Font Pixel Art Style
```css
font-family: 'Courier New', monospace;
letter-spacing: 0.05em;
```

## CSS Classes Cho Pixel Art

### Border (Viền)
```css
.pixel-border {
    border: 4px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-border-2 {
    border: 2px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-border-b-2 {
    border-bottom: 2px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-border-t-2 {
    border-top: 2px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-border-l-2 {
    border-left: 2px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-border-r-2 {
    border-right: 2px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}
```

### Shadow (Bóng)
```css
.pixel-shadow {
    box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.2);
}

.pixel-shadow-lg {
    box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.3);
}
```

### Corners (Góc)
```css
.pixel-corners {
    clip-path: polygon(0% 8px, 8px 8px, 8px 0%,
            calc(100% - 8px) 0%, calc(100% - 8px) 8px, 100% 8px,
            100% calc(100% - 8px), calc(100% - 8px) calc(100% - 8px), calc(100% - 8px) 100%,
            8px 100%, 8px calc(100% - 8px), 0% calc(100% - 8px));
}

.pixel-corners-sm {
    clip-path: polygon(0% 4px, 4px 4px, 4px 0%,
            calc(100% - 4px) 0%, calc(100% - 4px) 4px, 100% 4px,
            100% calc(100% - 4px), calc(100% - 4px) calc(100% - 4px), calc(100% - 4px) 100%,
            4px 100%, 4px calc(100% - 4px), 0% calc(100% - 4px));
}
```

### Font (Chữ)
```css
.pixel-font {
    font-family: 'Courier New', monospace;
    letter-spacing: 0.05em;
}
```

### Button (Nút)
```css
.pixel-button {
    transition: all 0.1s ease;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
}

.pixel-button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0px rgba(0, 0, 0, 0.3);
}

.pixel-button:active {
    transform: translate(0px, 0px);
    box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.2);
}
```

### Background (Nền)
```css
.pixel-bg {
    background-color: #f0f0f0;
    background-image:
        repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.03) 2px, rgba(0, 0, 0, 0.03) 4px),
        repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0, 0, 0, 0.03) 2px, rgba(0, 0, 0, 0.03) 4px);
}
```

### Input (Ô nhập liệu)
```css
.pixel-input {
    border: 3px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
    font-family: 'Courier New', monospace;
}
```

### Card (Thẻ)
```css
.pixel-card {
    border: 4px solid;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
    background: #ffffff;
    box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.2);
}
```

## Cách Sử Dụng

### 1. Context Provider

Để sử dụng style pixel art, cần bọc ứng dụng với `UIStyleProvider`:

```tsx
import { UIStyleProvider } from '@/contexts/ui-style-context'

function App() {
  return (
    <UIStyleProvider>
      {/* Ứng dụng của bạn */}
    </UIStyleProvider>
  )
}
```

### 2. Sử dụng trong Component

```tsx
import { useUIStyle } from '@/contexts/ui-style-context'

function MyComponent() {
  const { uiStyle, setUIStyle } = useUIStyle()
  
  return (
    <div>
      <button 
        className={`pixel-button ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}
        onClick={() => setUIStyle(uiStyle === 'normal' ? 'pixel' : 'normal')}
      >
        Toggle Style
      </button>
    </div>
  )
}
```

### 3. Sử dụng với UI Components

Hầu hết các UI components đều hỗ trợ prop `uiStyle`:

```tsx
import { Button, Card, Input } from '@/components/ui'

function MyForm() {
  const { uiStyle } = useUIStyle()
  
  return (
    <Card uiStyle={uiStyle} className="pixel-card">
      <Input uiStyle={uiStyle} className="pixel-input" />
      <Button uiStyle={uiStyle} className="pixel-button">
        Submit
      </Button>
    </Card>
  )
}
```

### 4. Áp dụng class trực tiếp

```tsx
<div className="pixel-card pixel-shadow-lg pixel-corners">
  <h2 className="pixel-font">Pixel Art Title</h2>
  <p className="pixel-font">Pixel art content</p>
  <button className="pixel-button pixel-border-2 pixel-corners-sm">
    Pixel Button
  </button>
</div>
```

## Nguyên Tắc Thiết Kế Pixel Art

### 1. Image Rendering
Luôn sử dụng `image-rendering: pixelated` để đảm bảo hình ảnh giữ được độ sắc nét của pixel.

### 2. Border và Shadow
- Sử dụng border dày (2-4px) thay vì border mỏng
- Shadow phải có hướng rõ ràng (ví dụ: 4px 4px 0px)
- Không sử dụng blur trong shadow

### 3. Font
- Sử dụng font monospace (Courier New)
- Thêm letter-spacing để tăng khoảng cách giữa ký tự
- Tránh font có serif hoặc quá mềm mại

### 4. Animation
- Giữ animation đơn giản và nhanh (0.1s thay vì 0.3s)
- Sử dụng transform thay vì các hiệu ứng phức tạp
- Tránh transition trên các thuộc tính không cần thiết

### 5. Màu sắc
- Sử dụng màu sắc đậm và rõ ràng
- Tránh gradient phức tạp
- Giữ độ tương phản cao giữa foreground và background

## Ví dụ Thực Tế

### Todo Item với Pixel Art Style

```tsx
export function TodoItem({ todo }: TodoItemProps) {
  const { uiStyle } = useUIStyle()
  
  return (
    <Card className={`pixel-shadow-md ${todo.completed ? 'opacity-60' : ''}`} uiStyle={uiStyle}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <Checkbox
            checked={todo.completed}
            className="mt-1"
            uiStyle={uiStyle}
          />
          <div className="flex-1">
            <h3 className={`font-semibold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
              {todo.title}
            </h3>
            <p className={`text-sm ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
              {todo.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

### Form với Pixel Art Style

```tsx
export function TodoForm() {
  const { uiStyle } = useUIStyle()
  
  return (
    <Card className="pixel-card pixel-shadow-lg" uiStyle={uiStyle}>
      <CardHeader className="pixel-border-b-2">
        <CardTitle className="pixel-font" uiStyle={uiStyle}>
          NEW TODO
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div>
            <Label className="pixel-font" uiStyle={uiStyle}>
              TITLE
            </Label>
            <Input
              className="pixel-input pixel-font"
              uiStyle={uiStyle}
              placeholder="Enter todo title..."
            />
          </div>
          <Button className="pixel-button pixel-corners pixel-font" uiStyle={uiStyle}>
            CREATE
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

## Kết Luận

Hệ thống style pixel art này được thiết kế để tạo ra giao diện retro với các đặc điểm đặc trưng của game 8-bit. Bằng cách sử dụng các class và component đã được định nghĩa, bạn có thể dễ dàng áp dụng style này vào các dự án khác của mình.

Để áp dụng vào dự án mới, bạn cần:

1. Copy các CSS classes từ file `src/styles/globals.css`
2. Copy context `UIStyleContext` từ file `src/contexts/ui-style-context.tsx`
3. Sử dụng prop `uiStyle` trong các component của bạn
4. Áp dụng các class `pixel-*` khi cần thiết

Chúc bạn thành công với việc áp dụng style pixel art vào dự án của mình!