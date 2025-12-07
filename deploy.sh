#!/bin/bash

# Script tự động deploy flipbook lên GitHub và Vercel
# Chạy: bash deploy.sh hoặc ./deploy.sh

echo "🚀 Bắt đầu deploy flipbook..."

# Kiểm tra git
if ! command -v git &> /dev/null; then
    echo "❌ Git chưa được cài đặt!"
    exit 1
fi

# Kiểm tra xem đã là git repo chưa
if [ ! -d ".git" ]; then
    echo "📦 Khởi tạo git repository..."
    git init
fi

# Thêm remote (nếu chưa có)
if ! git remote | grep -q "origin"; then
    echo "🔗 Thêm remote repository..."
    git remote add origin https://github.com/namprobe/hcm-flipbook-group5.git
fi

# Thêm tất cả files
echo "📝 Thêm files..."
git add .

# Commit
echo "💾 Commit changes..."
read -p "Nhập commit message (hoặc Enter để dùng mặc định): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Update flipbook - $(date '+%Y-%m-%d %H:%M:%S')"
fi
git commit -m "$commit_msg"

# Push lên GitHub
echo "⬆️  Push lên GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo "✅ Đã push lên GitHub thành công!"
    echo ""
    echo "🌐 Bước tiếp theo:"
    echo "1. Truy cập: https://vercel.com"
    echo "2. Import repo: namprobe/hcm-flipbook-group5"
    echo "3. Click Deploy"
    echo ""
    echo "Hoặc chạy: vercel (nếu đã cài Vercel CLI)"
else
    echo "❌ Lỗi khi push lên GitHub!"
    echo "Kiểm tra lại kết nối và quyền truy cập."
fi

