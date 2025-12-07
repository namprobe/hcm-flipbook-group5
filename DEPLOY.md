# 🚀 HƯỚNG DẪN DEPLOY LÊN VERCEL

## 📋 Yêu cầu
- ✅ Tài khoản GitHub (đã có repo: https://github.com/namprobe/hcm-flipbook-group5)
- ✅ Tài khoản Vercel (miễn phí tại https://vercel.com)

---

## 🔧 BƯỚC 1: Push code lên GitHub

### Mở Terminal/PowerShell trong thư mục project:

```bash
# Kiểm tra git đã được init chưa
git status

# Nếu chưa, khởi tạo git
git init

# Thêm remote repository
git remote add origin https://github.com/namprobe/hcm-flipbook-group5.git

# Thêm tất cả files
git add .

# Commit
git commit -m "Initial commit: Flipbook Hồ Chí Minh"

# Push lên GitHub
git branch -M main
git push -u origin main
```

**Lưu ý:** Nếu repo đã có files, có thể cần:
```bash
git pull origin main --allow-unrelated-histories
# Sau đó push lại
```

---

## 🌐 BƯỚC 2: Deploy lên Vercel

### Cách 1: Deploy qua Vercel Dashboard (Dễ nhất)

1. **Truy cập:** https://vercel.com
2. **Đăng nhập** bằng GitHub account
3. **Click "Add New Project"**
4. **Import Git Repository:**
   - Chọn repo: `namprobe/hcm-flipbook-group5`
   - Click "Import"
5. **Cấu hình Project:**
   - **Framework Preset:** Other (hoặc để Vercel tự detect)
   - **Root Directory:** `./` (mặc định)
   - **Build Command:** (để trống - không cần build)
   - **Output Directory:** (để trống)
6. **Click "Deploy"**
7. **Chờ 1-2 phút** → Vercel sẽ tự động deploy!

### Cách 2: Deploy qua Vercel CLI (Nhanh hơn)

```bash
# Cài đặt Vercel CLI (nếu chưa có)
npm i -g vercel

# Login vào Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (chọn account của bạn)
# - Link to existing project? N
# - Project name? hcm-flipbook-group5
# - Directory? ./
# - Override settings? N
```

---

## ✅ BƯỚC 3: Kiểm tra

Sau khi deploy xong, Vercel sẽ cung cấp:
- **Production URL:** `https://hcm-flipbook-group5.vercel.app`
- **Preview URL:** (cho mỗi commit mới)

**Test ngay:**
1. Mở URL được cung cấp
2. Kiểm tra flipbook hoạt động
3. Test lật trang, âm thanh, ảnh

---

## 🔄 CẬP NHẬT SAU NÀY

Mỗi khi push code mới lên GitHub:

```bash
git add .
git commit -m "Update flipbook"
git push origin main
```

**Vercel sẽ tự động deploy lại!** ✨

---

## 🎨 Tùy chỉnh Domain (Tùy chọn)

1. Vào Vercel Dashboard
2. Chọn project
3. Settings → Domains
4. Thêm domain tùy chỉnh (nếu có)

---

## 📊 Monitoring

Vercel cung cấp:
- ✅ Analytics (số lượt xem)
- ✅ Performance metrics
- ✅ Error logs
- ✅ Deployment history

---

## 🐛 Troubleshooting

### Lỗi: "Build failed"
- ✅ Kiểm tra `vercel.json` có đúng không
- ✅ Đảm bảo `index.html` ở root directory
- ✅ Kiểm tra đường dẫn ảnh: `images/` folder có tồn tại

### Lỗi: "404 Not Found"
- ✅ Kiểm tra `vercel.json` routing
- ✅ Đảm bảo file `index.html` tồn tại

### Ảnh không hiển thị
- ✅ Kiểm tra đường dẫn: `images/ten-anh.jpg`
- ✅ Đảm bảo folder `images/` được commit lên GitHub
- ✅ Kiểm tra case-sensitive (Windows vs Linux)

---

## 📝 Checklist trước khi deploy

- [ ] Tất cả files đã được commit
- [ ] Folder `images/` có đầy đủ ảnh
- [ ] Test local: mở `index.html` hoạt động OK
- [ ] `vercel.json` đã được tạo
- [ ] `.gitignore` đã được tạo

---

## 🎉 Hoàn tất!

Sau khi deploy, bạn sẽ có:
- ✅ URL công khai để chia sẻ
- ✅ HTTPS tự động
- ✅ CDN toàn cầu (tải nhanh)
- ✅ Auto-deploy khi push code mới

**Chúc bạn deploy thành công!** 🚀

---

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra Vercel Dashboard → Deployments → Logs
2. Kiểm tra GitHub repo có đầy đủ files không
3. Thử deploy lại

**Link repo:** https://github.com/namprobe/hcm-flipbook-group5

