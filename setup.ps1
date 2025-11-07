# 완전 재설치 스크립트
Write-Host "모든 프로세스를 종료한 후 실행하세요!" -ForegroundColor Yellow
Write-Host ""

# 캐시 및 모듈 삭제
Write-Host "캐시 및 모듈 삭제 중..." -ForegroundColor Cyan
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .vite -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.vite-temp -ErrorAction SilentlyContinue

Write-Host "재설치 중..." -ForegroundColor Cyan
npm install

Write-Host ""
Write-Host "완료! 이제 실행하세요:" -ForegroundColor Green
Write-Host "  npm run electron:dev" -ForegroundColor Yellow


