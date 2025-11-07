# React + Electron 프로젝트

React + Vite + Electron으로 구성된 데스크톱 애플리케이션입니다.

## 설치

```bash
npm install
```

## 개발

### React 웹 개발 서버만 실행

```bash
npm run dev
```

### Electron 앱 실행 (개발 모드)

Vite 개발 서버와 Electron을 함께 실행합니다:

```bash
npm run electron:dev
```

이 명령어는 자동으로:
1. Vite 개발 서버를 시작합니다
2. 개발 서버가 준비될 때까지 대기합니다
3. Electron 창을 엽니다

## 빌드

### React 앱만 빌드

```bash
npm run build
```

### Electron 앱 빌드 (배포용)

```bash
npm run electron:build
```

실행 파일이 `dist-electron` 폴더에 생성됩니다.

### Electron 앱 패키징 (테스트용, 설치 파일 미생성)

```bash
npm run electron:pack
```

## 프로젝트 구조

```
.
├── electron/
│   ├── main.js      # Electron 메인 프로세스
│   └── preload.js   # Preload 스크립트 (보안)
├── src/
│   ├── App.jsx      # React 메인 컴포넌트
│   └── ...
├── dist/            # 빌드된 React 앱
└── dist-electron/   # 빌드된 Electron 앱
```

## Electron API 사용하기

`electron/preload.js`에서 `window.electronAPI`를 통해 Electron 기능을 사용할 수 있습니다.

```javascript
// React 컴포넌트에서 사용 예시
console.log(window.electronAPI.getVersion())
console.log(window.electronAPI.platform)
```

