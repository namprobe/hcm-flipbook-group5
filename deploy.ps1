# PowerShell script để deploy flipbook lên GitHub
# Chạy: .\deploy.ps1

Write-Host "🚀 Bắt đầu deploy flipbook..." -ForegroundColor Cyan

# Kiểm tra git
try {
    git --version | Out-Null
} catch {
    Write-Host "❌ Git chưa được cài đặt!" -ForegroundColor Red
    exit 1
}

# Kiểm tra xem đã là git repo chưa
if (-not (Test-Path ".git")) {
    Write-Host "📦 Khởi tạo git repository..." -ForegroundColor Yellow
    git init
}

# Thêm remote (nếu chưa có)
$remoteExists = git remote | Select-String -Pattern "origin"
if (-not $remoteExists) {
    Write-Host "🔗 Thêm remote repository..." -ForegroundColor Yellow
    git remote add origin https://github.com/namprobe/hcm-flipbook-group5.git
}

# Thêm tất cả files
Write-Host "📝 Thêm files..." -ForegroundColor Yellow
git add .

# Commit
Write-Host "💾 Commit changes..." -ForegroundColor Yellow
$commitMsg = Read-Host "Nhập commit message (hoặc Enter để dùng mặc định)"
if ([string]::IsNullOrWhiteSpace($commitMsg)) {
    $commitMsg = "Update flipbook - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
}
git commit -m $commitMsg

# Push lên GitHub
Write-Host "⬆️  Push lên GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Đã push lên GitHub thành công!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Bước tiếp theo:" -ForegroundColor Cyan
    Write-Host "1. Truy cập: https://vercel.com" -ForegroundColor White
    Write-Host "2. Import repo: namprobe/hcm-flipbook-group5" -ForegroundColor White
    Write-Host "3. Click Deploy" -ForegroundColor White
    Write-Host ""
    Write-Host "Hoặc chạy: vercel (nếu đã cài Vercel CLI)" -ForegroundColor Yellow
} else {
    Write-Host "❌ Lỗi khi push lên GitHub!" -ForegroundColor Red
    Write-Host "Kiểm tra lại kết nối và quyền truy cập." -ForegroundColor Red
}

