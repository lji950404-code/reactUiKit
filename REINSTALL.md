# 완전 재설치 가이드

## 문제 해결을 위한 완전 재설치

**중요: 모든 프로그램을 종료한 후 실행하세요!**

### 1단계: 모든 프로세스 종료
- 모든 터미널 창 닫기
- Electron 창 모두 닫기
- VS Code 완전 종료

### 2단계: 재설치 (PowerShell에서 실행)

```powershell
cd F:\lji0404\coding\figma

# 캐시 삭제
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .vite -ErrorAction SilentlyContinue

# 재설치
npm install
```

### 3단계: 실행

```powershell
npm run electron:dev
```

## 대안: 수동 실행

터미널 2개를 열어서:

**터미널 1:**
```powershell
npm run dev
```

**터미널 2 (Vite가 시작된 후):**
```powershell
npm run electron
```

