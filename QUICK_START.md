# 🚀 HƯỚNG DẪN NHANH - QUICK START

## Bắt đầu ngay trong 3 bước

### Bước 1: Mở flipbook
```bash
# Chỉ cần double-click vào file index.html
# Hoặc mở bằng trình duyệt yêu thích
```

### Bước 2: Thử nghiệm các tính năng
- ⌨️ Nhấn phím mũi tên **←** **→** để lật trang
- 🖱️ Click nút **Trang trước** / **Trang sau**
- 📱 Vuốt trái/phải trên mobile
- 🔊 Click biểu tượng loa ở góc trên phải để bật/tắt âm thanh

### Bước 3: Thêm ảnh của bạn

#### Phương pháp đơn giản nhất (dùng ảnh online):

1. Tìm ảnh bạn muốn (ví dụ từ Wikipedia)
2. Copy link ảnh (chuột phải → Copy Image Address)
3. Mở file `index.html` bằng Notepad hoặc VS Code
4. Tìm dòng có `<div class="image-placeholder">`
5. Thay bằng:

```html
<img src="LINK_ẢNH_VỪA_COPY" alt="Mô tả" class="page-image">
```

**Ví dụ cụ thể:**

```html
<!-- TRƯỚC: -->
<div class="image-placeholder">
    📷 Chèn ảnh: Bác Hồ đọc Tuyên ngôn Độc lập 2/9/1945<br>
    <small>(Khuyến nghị: Ảnh lịch sử Quảng trường Ba Đình 2/9/1945)</small>
</div>

<!-- SAU: -->
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ho_Chi_Minh_1946.jpg/800px-Ho_Chi_Minh_1946.jpg" 
     alt="Chủ tịch Hồ Chí Minh" 
     class="page-image">
```

## 🎯 Test nhanh với ảnh mẫu

### Link ảnh mẫu có thể dùng ngay:

**Trang 1 - Làng Sen:**
```
https://baotanghochiminh.vn/images/anh-bai-viet/nha-san-ban-than.jpg
```

**Trang 2 - Bác Hồ trẻ:**
```
https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ho_Chi_Minh_1946.jpg/800px-Ho_Chi_Minh_1946.jpg
```

**Trang 9 - Tuyên ngôn Độc lập (QUAN TRỌNG):**
```
https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ho_Chi_Minh_proclaims_independence_2_September_1945.jpg/1024px-Ho_Chi_Minh_proclaims_independence_2_September_1945.jpg
```

## 📂 Cấu trúc thư mục đề xuất

```
flip-book/
├── index.html          ← File chính, mở file này
├── styles.css          ← Thiết kế
├── script.js           ← Chức năng
├── README.md           ← Hướng dẫn đầy đủ
├── IMAGE_GUIDE.md      ← Hướng dẫn về ảnh chi tiết
└── images/             ← Tạo thư mục này để chứa ảnh
    ├── lang-sen.jpg
    ├── bac-ho-tre.jpg
    └── tuyen-ngon.jpg
```

## 🎨 Thay đổi màu sắc nhanh

### Đổi màu nền trang:

Mở `styles.css`, tìm và thay đổi:

```css
/* Đổi màu trang giai đoạn 1 (tông nâu vàng) */
.phase-1 {
    background: linear-gradient(135deg, #f5deb3 0%, #daa520 100%);
}

/* Đổi màu trang giai đoạn 5 (tông đỏ) */
.phase-5 {
    background: linear-gradient(135deg, #ffb6b9 0%, #dc143c 100%);
}
```

## 🔧 Sửa lỗi thường gặp

### Lỗi 1: Ảnh không hiển thị
**Nguyên nhân:** Đường dẫn ảnh sai
**Giải pháp:** 
- Kiểm tra xem file ảnh có tồn tại không
- Dùng đường dẫn tuyệt đối (https://...) để test
- Kiểm tra tên file có đúng không (phân biệt hoa thường)

### Lỗi 2: Font chữ tiếng Việt bị lỗi
**Nguyên nhân:** Mất kết nối Internet khi load font
**Giải pháp:** 
- Đảm bảo có Internet khi mở flipbook lần đầu
- Font Merriweather sẽ tự động load từ Google Fonts

### Lỗi 3: Âm thanh không phát
**Nguyên nhân:** Trình duyệt chặn autoplay
**Giải pháp:** 
- Click vào trang web trước
- Sau đó mới lật trang thì sẽ có âm thanh

### Lỗi 4: Không lật được trang
**Nguyên nhân:** JavaScript bị lỗi
**Giải pháp:**
- Mở Console (F12) để xem lỗi
- Đảm bảo file `script.js` có trong cùng thư mục

## 💡 Tips hữu ích

1. **Backup trước khi chỉnh sửa:** Copy toàn bộ thư mục trước khi thay đổi
2. **Test từng bước:** Thêm 1 ảnh, test, rồi mới thêm tiếp
3. **Dùng ảnh nhỏ:** Ảnh < 500KB sẽ load nhanh hơn
4. **Kiểm tra trên nhiều trình duyệt:** Chrome, Firefox, Edge
5. **Dùng Ctrl+F5:** Để refresh cache nếu thay đổi không hiển thị

## 🎓 Học thêm

- **HTML cơ bản:** https://www.w3schools.com/html/
- **CSS cơ bản:** https://www.w3schools.com/css/
- **Tìm ảnh miễn phí:** https://unsplash.com, https://pexels.com

## 📞 Cần hỗ trợ?

### Checklist trước khi hỏi:
- ✅ Đã đọc README.md chưa?
- ✅ Đã đọc IMAGE_GUIDE.md chưa?
- ✅ Đã thử refresh (F5) chưa?
- ✅ Đã mở Console (F12) xem lỗi chưa?
- ✅ Đã backup code chưa?

### Khi báo lỗi, cung cấp:
1. Trình duyệt đang dùng (Chrome/Firefox/...)
2. Thao tác đã làm
3. Lỗi hiển thị (chụp màn hình)
4. Lỗi trong Console (nếu có)

## 🎉 Thành công!

Nếu bạn thấy flipbook hoạt động mượt mà, trang lật đẹp, có âm thanh và ảnh đẹp:
**CHÚC MỪNG! Bạn đã hoàn thành! 🎊**

---

**Chúc bạn tạo được flipbook đẹp về Tư tưởng Hồ Chí Minh!**

*"Không có gì quý hơn độc lập tự do" - Hồ Chí Minh*
