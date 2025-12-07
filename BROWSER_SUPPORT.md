# Hỗ trợ trình duyệt

## Desktop 🖥️

| Trình duyệt | Blur Effect | Hiệu ứng lật | Âm thanh |
|-------------|-------------|--------------|----------|
| Chrome 76+ | ✅ Đầy đủ | ✅ | ✅ |
| Firefox 103+ | ✅ Đầy đủ | ✅ | ✅ |
| Safari 9+ | ✅ Đầy đủ | ✅ | ✅ |
| Edge 79+ | ✅ Đầy đủ | ✅ | ✅ |

## Mobile 📱

### iOS
| Trình duyệt | Blur Effect | Hiệu ứng lật | Auto-hide controls |
|-------------|-------------|--------------|-------------------|
| Safari iOS 9+ | ✅ Đầy đủ | ✅ | ✅ |
| Chrome iOS | ✅ Đầy đủ | ✅ | ✅ |
| Firefox iOS | ✅ Đầy đủ | ✅ | ✅ |

### Android
| Trình duyệt | Blur Effect | Hiệu ứng lật | Auto-hide controls |
|-------------|-------------|--------------|-------------------|
| Chrome 76+ | ✅ Đầy đủ | ✅ | ✅ |
| Samsung Internet 14+ | ✅ Đầy đủ | ✅ | ✅ |
| Firefox Android | ⚠️ **Fallback** | ✅ | ✅ |
| UC Browser | ⚠️ **Fallback** | ✅ | ✅ |

## Giải thích Blur Effect

### ✅ Có blur (backdrop-filter support)
- Controls có nền trong suốt với blur 10-15px
- Màu sắc: `rgba(139, 111, 71, 0.85)`
- Hiệu ứng: Mờ nền phía sau, sang trọng

### ⚠️ Fallback (không có blur)
- Controls có nền đậm hơn không trong suốt
- Màu sắc: `rgba(90, 58, 26, 0.98)` (nâu đậm)
- Vẫn đẹp và dễ đọc, nhưng không có hiệu ứng blur

## Kích thước tối ưu

### Desktop
- **Full HD+ (1920px+)**: Flipbook 1200x800px
- **Large (1440-1919px)**: Flipbook 1000x700px
- **Standard (1024px+)**: Flipbook 900x600px

### Tablet
- **iPad, Android Tablet**: Flipbook 95vw x 60vh

### Mobile
- **iPhone 14 Pro Max**: Aspect ratio 3:4, max-height 600px
- **Android phones**: Aspect ratio 3:4, max-height 600px

## Tính năng đặc biệt

### Auto-hide Controls
- ✅ Hoạt động trên **TẤT CẢ** thiết bị (desktop + mobile)
- Tự động ẩn sau **3-4 giây** không tương tác
- **Toggle**: Click/tap vào flipbook để ẩn/hiện controls
- Hiện tạm thời khi di chuyển chuột/touch
- Giữ controls khi hover/touch vào nó
- Hint text trên desktop: "👆 Click để ẩn/hiện điều hướng"

### Swipe Gestures
- ✅ Vuốt trái/phải để lật trang
- ✅ Hỗ trợ cả iOS và Android

### Sound Effect
- ✅ Tiếng "xoạt" giấy thực tế
- ✅ Nút bật/tắt ở góc phải trên
- ✅ Sử dụng Web Audio API

## Test checklist

- [ ] iOS Safari (iPhone 14 Pro Max)
- [ ] Chrome Android (Samsung Galaxy S23)
- [ ] Firefox Android (fallback test)
- [ ] Chrome Desktop (Full HD)
- [ ] Safari macOS
- [ ] Edge Windows

## Known Issues

1. **Firefox Android**: Không hỗ trợ backdrop-filter blur → Dùng fallback background đậm
2. **WebView cũ**: Một số app Android WebView cũ có thể không hiển thị blur
3. **UC Browser**: Không hỗ trợ đầy đủ backdrop-filter

## Giải pháp

Chúng tôi sử dụng `@supports` để detect browser support:

```css
/* Fallback cho tất cả trình duyệt */
.controls {
    background: rgba(90, 58, 26, 0.98); /* Nền đậm */
}

/* Chỉ áp dụng blur nếu hỗ trợ */
@supports (backdrop-filter: blur(10px)) or (-webkit-backdrop-filter: blur(10px)) {
    .controls {
        background: rgba(139, 111, 71, 0.85); /* Nền trong suốt */
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    }
}
```

Điều này đảm bảo:
- ✅ Trình duyệt hỗ trợ blur → Hiệu ứng đẹp
- ✅ Trình duyệt không hỗ trợ → Vẫn dễ đọc và đẹp
- ✅ Không có UI bị hỏng

