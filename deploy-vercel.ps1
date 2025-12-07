# Deploy to Vercel - Version 3.0
# Script tự động deploy và clear cache

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   DEPLOY FLIPBOOK TO VERCEL (v3.0)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Kiểm tra git status
Write-Host "1. Kiểm tra thay đổi..." -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "2. Add all changes..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "3. Commit changes..." -ForegroundColor Yellow
$commitMessage = "Update: Fix layout on Vercel - Version 3.0 with cache busting"
git commit -m $commitMessage

Write-Host ""
Write-Host "4. Push to GitHub..." -ForegroundColor Yellow
git push origin main

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ✅ DEPLOY HOÀN TẤT!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Lưu ý:" -ForegroundColor Cyan
Write-Host "   - Vercel sẽ tự động deploy trong ~1-2 phút" -ForegroundColor White
Write-Host "   - Nếu vẫn thấy giao diện cũ:" -ForegroundColor White
Write-Host "     1. Hard refresh: Ctrl + Shift + R (hoặc Cmd + Shift + R)" -ForegroundColor Yellow
Write-Host "     2. Clear browser cache" -ForegroundColor Yellow
Write-Host "     3. Thử Incognito/Private mode" -ForegroundColor Yellow
Write-Host ""
Write-Host "🔗 Link dự án: https://github.com/namprobe/hcm-flipbook-group5" -ForegroundColor Cyan
Write-Host ""
Write-Host "✨ Version 3.0 Changes:" -ForegroundColor Magenta
Write-Host "   - Auto-hide controls on all devices" -ForegroundColor White
Write-Host "   - Click to toggle controls" -ForegroundColor White
Write-Host "   - Fixed title layout" -ForegroundColor White
Write-Host "   - Cache busting for CSS/JS" -ForegroundColor White
Write-Host ""

# Đợi 3 giây
Write-Host "Vercel đang deploy..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host "Xong! Kiểm tra deployment tại: https://vercel.com" -ForegroundColor Green

