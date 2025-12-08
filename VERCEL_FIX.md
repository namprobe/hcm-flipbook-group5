# 🔧 Fix: Flipbook xấu trên Vercel

## ❌ Vấn đề
- Trên **local** → Đẹp, controls nhúng trong flipbook
- Trên **Vercel** → Xấu, tiêu đề to, layout lỗi

## ✅ Nguyên nhân
1. **Browser cache cũ** - Vercel đã deploy mới nhưng browser vẫn dùng CSS/JS cũ
2. **Tiêu đề dài** - Xuống nhiều dòng chiếm không gian
3. **Vercel cache** - CDN cache file cũ

## 🛠️ Giải pháp đã áp dụng

### 1. Cache Busting
Đã thêm version query string:
```html
<link rel="stylesheet" href="styles.css?v=3.0">
<script src="script.js?v=3.0"></script>
```

### 2. Cấu hình Vercel Cache
File `vercel.json` đã được cập nhật:
```json
{
  "headers": [
    {
      "source": "/index.html",
      "headers": [
        { "key": "Cache-Control", "value": "no-cache, no-store, must-revalidate" }
      ]
    },
    {
      "source": "/(styles.css|script.js)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }
      ]
    }
  ]
}
```

### 3. Tiêu đề ngắn gọn
Đã sửa tiêu đề:
```html
<!-- Trước -->
<h1>Cơ Sở, Quá Trình Hình Thành Và Phát Triển Tư Tưởng Hồ Chí Minh</h1>

<!-- Sau -->
<h1>QUÁ TRÌNH HÌNH THÀNH VÀ PHÁT TRIỂN<br>TƯ TƯỞNG HỒ CHÍ MINH</h1>
```

### 4. Layout cố định
Container với flexbox:
```css
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
}
```

## 📋 Cách deploy

### Option 1: Script tự động (Khuyên dùng)
```powershell
.\deploy-vercel.ps1
```

### Option 2: Manual
```bash
git add .
git commit -m "Fix layout on Vercel - v3.0"
git push origin main
```

## 🌐 Sau khi deploy

### Nếu VẪN thấy giao diện cũ:

#### Chrome/Edge
1. Mở Developer Tools (F12)
2. **Right-click vào nút Refresh** → **Empty Cache and Hard Reload**
3. Hoặc: `Ctrl + Shift + R`

#### Firefox
1. `Ctrl + Shift + Delete`
2. Chọn "Cached Web Content"
3. Click "Clear Now"
4. Hoặc: `Ctrl + Shift + R`

#### Safari
1. `Cmd + Option + E` (Empty caches)
2. `Cmd + R` (Reload)

#### Mobile
1. Thử **Incognito/Private mode**
2. Clear browser cache trong Settings
3. Close và reopen browser

## ✨ Kiểm tra đã fix chưa

Sau khi hard reload, bạn phải thấy:
- ✅ Tiêu đề ngắn gọn (2 dòng)
- ✅ Flipbook to, căn giữa
- ✅ Controls nằm BÊN TRONG flipbook (dưới cùng, giữa)
- ✅ Controls tự ẩn sau 3-4 giây
- ✅ Click vào flipbook để toggle controls

## 🐛 Nếu vẫn lỗi

### Debug trên Vercel
1. Vào https://vercel.com/your-project
2. Check deployment logs
3. Xem "Functions" tab xem có lỗi không

### Debug trên Browser
1. Mở DevTools (F12)
2. Tab **Network**
3. Reload page (Ctrl + Shift + R)
4. Kiểm tra:
   - `styles.css?v=3.0` - Status 200
   - `script.js?v=3.0` - Status 200
   - Console có lỗi không?

### Force Vercel rebuild
```bash
# Delete deployment trên Vercel dashboard
# Rồi push lại
git commit --allow-empty -m "Force rebuild"
git push origin main
```

## 📊 Version History

| Version | Date | Changes |
|---------|------|---------|
| 3.0 | Hôm nay | Auto-hide controls, cache busting, layout fixes |
| 2.0 | Trước đó | Font fixes, images, sound effects |
| 1.0 | Ban đầu | Initial flipbook |

## 🔗 Links

- **GitHub**: https://github.com/namprobe/hcm-flipbook-group5
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Production URL**: Check Vercel dashboard

## 💡 Tips

1. **Mỗi lần update CSS/JS**, tăng version number:
   ```html
   href="styles.css?v=3.1"
   ```

2. **Test trước khi deploy**:
   - Test local với `Ctrl + Shift + R`
   - Test trên mobile emulator
   - Test trên nhiều browser

3. **Deploy off-peak hours**:
   - Vercel CDN có thể mất 5-10 phút để propagate
   - Deploy tối hoặc sáng sớm

4. **Kiểm tra sau deploy**:
   - Hard reload 2-3 lần
   - Test Incognito
   - Test mobile device thật
   - Share link cho bạn bè test

---

**Tạo bởi**: AI Assistant  
**Cập nhật**: Version 3.0 với cache busting và layout fixes

