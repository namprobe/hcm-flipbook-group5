# Flipbook: Quá Trình Hình Thành Tư Tưởng Hồ Chí Minh

## Giới thiệu

Flipbook tương tác về quá trình hình thành và phát triển tư tưởng Hồ Chí Minh, từ thời kỳ hình thành đến những thắng lợi vĩ đại của cách mạng Việt Nam.

## Hỗ trợ trình duyệt

✅ **iOS Safari** - Đầy đủ blur effect  
✅ **Chrome Android** - Đầy đủ blur effect  
⚠️ **Firefox Android** - Fallback (nền đậm, không blur)  
✅ **Desktop** - Đầy đủ trên tất cả trình duyệt hiện đại

Chi tiết: [BROWSER_SUPPORT.md](./BROWSER_SUPPORT.md)

## Nội dung

Flipbook bao gồm 10 trang nội dung chính chia thành 5 phần:

### PHẦN 1: Thời kỳ hình thành tư tưởng yêu nước (Trước 5/6/1911)
- Trang 1: Cội nguồn quê hương & Gia đình
- Trang 2: Những trăn trở đầu đời

### PHẦN 2: Tìm đường cứu nước (6/6/1911 - 30/12/1920)
- Trang 3: Hành trình vạn dặm
- Trang 4: Bước ngoặt lịch sử

### PHẦN 3: Hình thành tư tưởng cơ bản (31/12/1920 - 3/2/1930)
- Trang 5: Hoạt động thực tiễn sôi nổi
- Trang 6: Tác phẩm & Cương lĩnh

### PHẦN 4: Vượt qua thử thách (4/2/1930 - 28/1/1941)
- Trang 7: Kiên định lập trường
- Trang 8: Chuyển hướng chiến lược

### PHẦN 5: Phát triển & Thắng lợi (29/1/1941 - 2/9/1969)
- Trang 9: Kỷ nguyên Độc lập - Tự do
- Trang 10: Kháng chiến & Kiến quốc

## Tính năng

- **Hiệu ứng lật trang 3D** mượt mà và chân thực
- **Màu sắc chuyển dần** từ nâu vàng (giấy cũ) sang đỏ hào hùng
- **Font chữ tiếng Việt** (EB Garamond) hiển thị đẹp, hỗ trợ dấu sắc/huyền hoàn hảo
- **Khung ảnh cổ điển** với hiệu ứng giấy cũ, viền gỗ 3 lớp
- **Auto-hide Controls** thông minh:
  - ✨ Tự động ẩn sau 3-4 giây không tương tác
  - 👆 **Click vào flipbook** để toggle (ẩn/hiện) điều hướng
  - 🖱️ Di chuyển chuột để tạm hiện controls
  - 📱 Hoạt động trên **TẤT CẢ** thiết bị (desktop + mobile)
- **Hiệu ứng âm thanh** lật giấy chân thực (có thể bật/tắt)
- **Responsive design** hoạt động tốt trên mọi kích thước màn hình
- **Điều khiển đa dạng:**
  - Nút bấm Trang trước/Trang sau (auto-hide)
  - Phím mũi tên trái/phải
  - Vuốt (swipe) trên mobile
  - Nút bật/tắt âm thanh (góc phải trên)

## Cách sử dụng

### 💡 Tính năng Auto-hide Controls

Controls (nút điều hướng) sẽ **tự động ẩn** sau 3-4 giây để bạn thưởng thức flipbook không bị che khuất:

- **Để hiện controls**: Di chuyển chuột hoặc chạm vào màn hình
- **Để toggle (ẩn/hiện)**: Click/tap vào bất kỳ đâu trên flipbook
- **Để giữ controls luôn hiện**: Hover chuột vào controls (desktop)
- **Sau khi lật trang**: Controls tự ẩn sau 3 giây

👉 *Mẹo*: Trên desktop, hover vào flipbook sẽ thấy hint "👆 Click để ẩn/hiện điều hướng"

---

### 1. Mở trực tiếp trên trình duyệt

Chỉ cần mở file `index.html` bằng bất kỳ trình duyệt web hiện đại nào (Chrome, Firefox, Edge, Safari).

```bash
# Trên Windows, có thể double-click vào file index.html
# Hoặc chạy lệnh:
start index.html
```

### 2. Sử dụng Local Server (khuyến nghị)

Nếu muốn trải nghiệm tốt hơn, có thể sử dụng local server:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (với http-server):**
```bash
npx http-server -p 8000
```

Sau đó truy cập: `http://localhost:8000`

### 3. Deploy lên Vercel (Production) 🌐

**Xem hướng dẫn chi tiết:** [DEPLOY.md](DEPLOY.md)

**Quick start:**
```bash
# Windows PowerShell
.\deploy.ps1

# Linux/Mac
bash deploy.sh

# Hoặc manual
git add .
git commit -m "Deploy flipbook"
git push origin main
```

Sau đó:
1. Truy cập https://vercel.com
2. Import repo: `namprobe/hcm-flipbook-group5`
3. Click Deploy

**Repo GitHub:** https://github.com/namprobe/hcm-flipbook-group5

**⚠️ Nếu giao diện trên Vercel bị lỗi (khác local):**

Nguyên nhân: Browser cache hoặc Vercel CDN cache file cũ

**Giải pháp:**
```bash
# Deploy bằng script mới (có cache busting)
.\deploy-vercel.ps1

# Sau đó HARD RELOAD browser:
# - Chrome/Edge: Ctrl + Shift + R
# - Firefox: Ctrl + Shift + R  
# - Safari: Cmd + Shift + R
# - Mobile: Thử Incognito mode
```

📄 Chi tiết: Xem file `VERCEL_FIX.md`

## Cấu trúc dự án

```
flip-book/
│
├── index.html      # File HTML chính
├── styles.css      # File CSS cho thiết kế và animation
├── script.js       # File JavaScript điều khiển flipbook
└── README.md       # File hướng dẫn này
```

## Tùy chỉnh

### Thay đổi màu sắc

Trong file `styles.css`, bạn có thể tùy chỉnh màu sắc cho từng giai đoạn:

```css
.phase-1 { background: linear-gradient(...); }
.phase-2 { background: linear-gradient(...); }
.phase-3 { background: linear-gradient(...); }
.phase-4 { background: linear-gradient(...); }
.phase-5 { background: linear-gradient(...); }
```

### Thay đổi nội dung

Chỉnh sửa nội dung trong file `index.html` tại các thẻ `<div class="page">`.

### Thêm hình ảnh

**📖 Xem hướng dẫn chi tiết:** [IMAGE_GUIDE.md](IMAGE_GUIDE.md)

Mỗi trang đã có sẵn khu vực placeholder cho ảnh. Để thêm ảnh, tìm phần `<div class="image-placeholder">` và thay thế bằng:

```html
<img src="images/ten-anh.jpg" alt="Mô tả ảnh" class="page-image">
```

**Ví dụ cụ thể cho Trang 9 (Tuyên ngôn Độc lập):**
```html
<!-- Thay vì placeholder -->
<div class="image-placeholder">
    📷 Chèn ảnh: Bác Hồ đọc Tuyên ngôn Độc lập 2/9/1945
</div>

<!-- Dùng ảnh thật -->
<img src="images/tuyen-ngon-doc-lap.jpg" 
     alt="Bác Hồ đọc Tuyên ngôn Độc lập" 
     class="page-image">
<p class="image-caption">Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, 2/9/1945</p>
```

**Gợi ý ảnh quan trọng:**
- Trang 1: Làng Sen, quê hương Bác
- Trang 2: Chân dung Bác Hồ thời trẻ
- Trang 3: Tàu thủy hoặc bản đồ hành trình
- Trang 4: Đại hội Tours 1920
- Trang 9: Bác đọc Tuyên ngôn Độc lập ⭐ (quan trọng nhất)
- Trang 10: Chiến thắng Điện Biên Phủ

## Hiệu ứng âm thanh

Flipbook có tích hợp âm thanh lật trang sử dụng Web Audio API:
- 🔊 Âm thanh nhẹ nhàng khi lật trang
- 🎚️ Nút bật/tắt âm thanh ở góc trên phải
- 🎵 Tự động tạo âm thanh, không cần file mp3

### Thêm nhạc nền (tùy chọn)

Nếu muốn thêm nhạc nền, tạo thư mục `sounds/` và thêm vào `index.html`:

```html
<audio id="bgMusic" loop volume="0.3">
    <source src="sounds/background-music.mp3" type="audio/mpeg">
</audio>
```

**Nhạc gợi ý:**
- Tiếng hát Sông Lam
- Khúc ca Hồ Chí Minh
- Nhạc không lời truyền thống Việt Nam

## Yêu cầu hệ thống

- Trình duyệt web hiện đại hỗ trợ:
  - CSS3 (3D Transforms)
  - ES6 JavaScript
  - HTML5
  - Web Audio API (cho âm thanh)

## Tương thích

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Giấy phép

Dự án này được tạo ra cho mục đích giáo dục và học tập.

## Liên hệ

Nếu có bất kỳ câu hỏi hoặc góp ý nào, vui lòng liên hệ.

---

**"Không có gì quý hơn độc lập tự do" - Hồ Chí Minh**
