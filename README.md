# 🚀 KiếmTiền Online - Website Kiếm Tiền Uy Tín

Một website tĩnh hiện đại, đẹp và chuyên nghiệp để đăng các công việc kiếm tiền online với phần giới thiệu hấp dẫn.

## ✨ Tính Năng Chính

✅ Responsive Design - Tương thích mobile, tablet, desktop  
✅ Dark Mode - Chế độ tối được lưu tự động  
✅ Smooth Animations - Hiệu ứng mượt với AOS  
✅ Sticky Navigation - Menu dính khi scroll  
✅ Introduction Section - Phần giới thiệu hấp dẫn  
✅ Reviews Slider - Swiper carousel  
✅ Counter Animation - Thống kê động  
✅ **Visitor Counter** - Số lượt truy cập trang web thực tế  
✅ **Zalo Support Button** - Nút hỗ trợ floating ở góc  
✅ Zalo Integration - Liên hệ trực tiếp qua Zalo  
✅ Button Ripple Effect - Hiệu ứng khi click  
✅ Typing Text Animation  

## 📁 Cấu Trúc File

```
kiemtienprj/
├── index.html      # File HTML chính
├── style.css       # CSS - Màu sắc, layout
├── script.js       # JavaScript - Tương tác
└── README.md       # Hướng dẫn này
```

## 🚀 Cách Chạy Website

### Cách 1: Nhấp đúp file (Dễ nhất)
Vào `d:\kiemtienprj\` → Ghép đúp `index.html` → Website sẽ mở

### Cách 2: Live Server (VS Code)
1. Mở `d:\kiemtienprj\` trong VS Code
2. Cài extension "Live Server"
3. Nhấp phải -> "Open with Live Server"

### Cách 3: Python
```bash
cd d:\kiemtienprj
python -m http.server 8000
```
Sau đó: `http://localhost:8000/`

## ⚙️ Tùy Chỉnh Ngay Lập Tức

### 1️⃣ Thay Số Zalo (QUAN TRỌNG!)
Mở `index.html`, tìm `0389293178` và thay bằng số điện thoại của bạn
```html
<a href="https://zalo.me/0389293178"
→ <a href="https://zalo.me/0982xxxxxx"
```

### 2️⃣ Thay Facebook
Mở `index.html`, tìm `triuthei` và thay
```html
<a href="https://www.facebook.com/triuthei"
→ <a href="https://www.facebook.com/YOUR_USERNAME"
```

### 4️⃣ Thay Zalo Support Group (Nút hỗ trợ)
Mở `index.html`, tìm `zalo-support-btn` rồi thay link:
```html
<a href="https://zalo.me/g/jnybde961"
→ <a href="https://zalo.me/g/YOUR_GROUP_ID"
```

### 5️⃣ Thay Nội Dung Job
Tìm `<!-- Job Card 1 -->`, `<!-- Job Card 2 -->` trong HTML rồi sửa:
- Tiêu đề job
- Thu nhập (200.000 VNĐ, etc.)
- Mô tả
- Yêu cầu

### 6️⃣ Thay Màu Sắc
Mở `style.css`, tìm `:root`, thay:
```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

Màu đẹp khác:
- **Hồng-Đỏ**: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
- **Xanh lam**: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`

### 7️⃣ Thay Thống Kê
Tìm `<!-- Statistics Section -->`, sửa `data-target`:
```html
<span class="counter" data-target="5000">0</span>+
```

### 8️⃣ Cập Nhật Phần Giới Thiệu
Tìm `<!-- Introduction Section -->` rồi sửa:
- H2 tiêu đề
- Các paragraph
- Features

## 🎯 Zalo Support Button (Nút Hỗ Trợ)

### Tính Năng
- **Vị Trí**: Fixed ở góc phải dưới (trên nút "Back to Top")
- **Icon**: Zalo xanh
- **Pulse**: Dấu đỏ nhỏ để hiển thị có tin nhắn mới
- **Hover**: Scale up và glow effect
- **Responsive**: Tự động điều chỉnh kích thước trên mobile

### Thay Đổi Link Zalo Group
Mở `index.html`, tìm:
```html
<a href="https://zalo.me/g/jnybde961"
```
Thay `jnybde961` bằng ID group Zalo của bạn

### Tìm ID Zalo Group
1. Tạo group Zalo
2. Bở link trong Zalo: `zalo.me/g/ABC123XYZ`
3. Copy phần sau `/g/` (ví dụ: `ABC123XYZ`)
4. Thay vào link trên

## 🎯 Visitor Counter (Counter Tối)

### Cách Hoạt Động
- Đếm số lần trang web được truy cập
- **Lưu trữ**: Sử dụng localStorage (không cần database)
- **Hiển thị**: Ở cuối trang trước footer
- **Tự động cập nhật**: Mỗi lần load trang số +1

### Xem Số Truy Cập
1. Mở website trong trình duyệt
2. Cuộn xuống cuối trang, trước Footer
3. Xem "Số người đã ghé thăm"
4. F5 để refresh, số sẽ tăng lên

### Xóa Counter (Reset)
Nếu muốn reset lại từ 0:

**Cách 1: Dùng browser console**
```javascript
// F12 → Console → Nhập:
localStorage.removeItem('visitCount');
```

**Cách 2: Xóa cache browser**
- Nhấn Ctrl + Shift + Delete
- Xóa "Cookies and cached images"
- Reload trang

### Tùy Chỉnh Counter
Mở `script.js`, tìm `initVisitorCounter()` để sửa đổi

Sao chép block này và thay đổi:
```html
<div class="job-card" data-aos="fade-up">
    <div class="job-card-header">
        <span class="job-icon"><i class="fas fa-icon-name"></i></span>
        <span class="job-salary">XXX.XXX VNĐ</span>
    </div>
    <h3 class="job-title">Tên Công Việc</h3>
    <p class="job-description">Mô tả...</p>
    <div class="job-requirements">
        <h4><i class="fas fa-check-circle"></i> Yêu cầu:</h4>
        <ul>
            <li>Yêu cầu 1</li>
            <li>Yêu cầu 2</li>
        </ul>
    </div>
    <div class="job-safety">
        <p><i class="fas fa-shield-alt"></i> Cam kết không lộ bất kỳ thông tin gì – đảm bảo an toàn</p>
    </div>
    <a href="https://zalo.me/0389293178" target="_blank" class="btn btn-secondary btn-block">
        <i class="fab fa-zalo"></i> Liên Hệ Ngay qua Zalo
    </a>
</div>
```

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 480px

## 💡 Mẹo Nâng Cao

### Tùy Chỉnh Typing Effect
Mở `script.js`, tìm:
```js
const texts = ['Kiếm Tiền Online Uy Tín', 'Công Việc Đơn Giản', 'Nhận Tiền Nhanh'];
```
Thêm hoặc xóa text theo ý

### Thêm Analytics
Thêm vào trước `</body>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
<script>
  gtag('config', 'YOUR_ID');
</script>
```

## 🐛 Khắc Phục Lỗi

| Vấn đề | Giải pháp |
|-------|---------|
| Không load CSS/icons | Refresh (Ctrl+F5), kiểm tra internet |
| Zalo link không mở | Kiểm tra format: `zalo.me/0987654321` (chỉ số) |
| Animation chậm | Giảm `--transition` trong CSS |
| Dark mode không lưu | Xóa cache, chắc localStorage bật |

## 📚 Thư Viện Sử Dụng

- Font Awesome 6.4.0 - Icons
- Swiper 10 - Slider
- AOS 2.3.4 - Scroll animations
- CSS3 & ES6+ - Native effects

## 📊 Cấu Trúc HTML

```
Hero Section
├─ Tiêu đề chính
├─ Mô tả
└─ CTA Button

Introduction Section ⭐ NEW
├─ Tiêu đề giới thiệu
├─ Features (3 items)
└─ Hình minh hoạ

Jobs Section
├─ Job Card 1
├─ Job Card 2
└─ Job Card 3

Stats Section
├─ Người tham gia
├─ Tiền đã trả
├─ % Hài lòng
└─ Giao dịch thành công

Reviews Section
└─ Swiper Slider

Footer
└─ Thông tin & mạng xã hội
```

## 🎯 Tùy Chỉnh Từng Phần

### Navigation
- Logo, menu links: Tìm `.navbar` trong HTML

### Hero
- Tiêu đề: `<h1 class="typing-text"`
- Button: `<button class="btn btn-primary"`

### Job Cards
- All job info trong `<!-- Job Card X -->`
- Icon: `<i class="fas fa-icon-name">`

### Footer
- Links: Tìm `<a href="..."`

## ✅ Checklist Cần Làm

- [ ] Thay số Zalo
- [ ] Thay Facebook
- [ ] Thay nội dung job
- [ ] Test trên mobile
- [ ] Test dark mode
- [ ] Kiểm tra tất cả links

## 📧 Hỗ Trợ

- **Zalo**: 0389293178
- **Facebook**: https://www.facebook.com/triuthei

---

**Website sẵn sàng để sử dụng! Mở `index.html` để bắt đầu. 🎉**

*Cập nhật: April 2, 2026*
