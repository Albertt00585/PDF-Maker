const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

// Pastram setarile (regulile salvate) din versiunea veche a aplicatiei,
// care le tinea in folderul "Ordonare Poze DigiRX".
const legacyUserData = path.join(app.getPath('appData'), 'Ordonare Poze DigiRX');
if (fs.existsSync(legacyUserData)) app.setPath('userData', legacyUserData);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 820,
    minWidth: 720,
    minHeight: 560,
    title: 'PDF Maker',
    icon: path.join(__dirname, 'icon.ico'),
    backgroundColor: '#f4efe6',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadFile('index.html');
}

function setupAutoUpdate() {
  // Doar in aplicatia instalata (nu cand rulezi cu "npm start")
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('update-downloaded', async (info) => {
    const { response } = await dialog.showMessageBox(mainWindow, {
      type: 'info',
      buttons: ['Reporneste acum', 'Mai tarziu'],
      defaultId: 0,
      cancelId: 1,
      title: 'Actualizare disponibila',
      message: `Versiunea ${info.version} a fost descarcata.`,
      detail: 'Aplicatia se actualizeaza la repornire. Daca alegi "Mai tarziu", actualizarea se instaleaza automat cand inchizi aplicatia.'
    });
    if (response === 0) autoUpdater.quitAndInstall();
  });

  autoUpdater.on('error', (err) => {
    // Fara internet sau GitHub indisponibil: aplicatia merge normal
    console.error('Eroare update:', err ? err.message : 'necunoscuta');
  });

  autoUpdater.checkForUpdates().catch(() => {});
}

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdate();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
