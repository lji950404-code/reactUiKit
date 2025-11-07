import { app, BrowserWindow } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Electron 보안을 위한 설정
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true'

// 개발 모드 확인
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  })

  // 개발 모드일 때는 Vite 개발 서버, 프로덕션에서는 빌드된 파일 로드
  if (isDev) {
    // 포트가 변경될 수 있으므로 환경 변수에서 가져오거나 기본값 사용
    const port = process.env.VITE_PORT || '5173'
    mainWindow.loadURL(`http://localhost:${port}`)
    // 개발자 도구 자동 열기
    mainWindow.webContents.openDevTools()
    
    // Vite 개발 서버가 준비될 때까지 대기
    mainWindow.webContents.on('did-fail-load', () => {
      setTimeout(() => {
        mainWindow.loadURL(`http://localhost:${port}`)
      }, 1000)
    })
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

// 앱이 준비되면 창 생성
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    // macOS에서 독 아이콘 클릭 시 창 재생성
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 모든 창이 닫히면 종료 (macOS 제외)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

