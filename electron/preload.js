import { contextBridge, ipcRenderer } from 'electron'

// 렌더러 프로세스에서 사용할 API 노출
contextBridge.exposeInMainWorld('electronAPI', {
  // 예제 API (필요에 따라 수정)
  getVersion: () => process.versions.electron,
  platform: process.platform,
  
  // IPC 통신 예제 (필요시 사용)
  // sendMessage: (message) => ipcRenderer.invoke('send-message', message),
  // onMessage: (callback) => ipcRenderer.on('message', callback),
})

