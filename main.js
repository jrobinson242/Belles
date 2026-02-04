import { app, BrowserWindow, Menu, ipcMain, dialog } from 'electron';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFile, mkdir, readFile } from 'fs/promises';
import { homedir } from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1600,
        height: 1000,
        minWidth: 1200,
        minHeight: 800,
        webPreferences: {
            preload: join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        },
        icon: join(__dirname, 'icon.ico')
    });

    mainWindow.loadFile('bellesinvoice.html');
    
    // Open DevTools in development
    // mainWindow.webContents.openDevTools();

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// Create menu
function createMenu() {
    const template = [
        {
            label: 'File',
            submenu: [
                {
                    label: 'Exit',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Edit',
            submenu: [
                { role: 'undo' },
                { role: 'redo' },
                { type: 'separator' },
                { role: 'cut' },
                { role: 'copy' },
                { role: 'paste' }
            ]
        },
        {
            label: 'Help',
            submenu: [
                {
                    label: 'About',
                    click: () => {
                        // You can create an about dialog here
                    }
                }
            ]
        }
    ];

    Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// Set default download path to client's OneDrive
const defaultDownloadPath = 'C:\\Users\\JohnRobinson\\OneDrive - Resource Search Company Inc\\Projects\\Belles\\InvoiceProject\\Invoices';

// Clients JSON storage
const clientsFilePath = join(app.getPath('userData'), 'clients.json');

async function readClientsFile() {
    try {
        const data = await readFile(clientsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            return {};
        }
        throw error;
    }
}

async function writeClientsFile(clients) {
    await mkdir(dirname(clientsFilePath), { recursive: true });
    await writeFile(clientsFilePath, JSON.stringify(clients, null, 2));
}

// Handle PDF save requests from renderer
ipcMain.handle('save-pdf', async (event, { pdfData, filename, clientName }) => {
    try {
        // Create client-specific subfolder path
        const clientFolder = clientName ? join(defaultDownloadPath, clientName) : defaultDownloadPath;
        
        // Ensure the directory exists
        await mkdir(clientFolder, { recursive: true });
        
        const defaultFilePath = join(clientFolder, filename);
        console.log('Save dialog defaultPath:', defaultFilePath);
        console.log('Directory exists check - clientFolder:', clientFolder);
        
        const { filePath } = await dialog.showSaveDialog(mainWindow, {
            title: 'Save Invoice PDF',
            defaultPath: defaultFilePath,
            filters: [
                { name: 'PDF Files', extensions: ['pdf'] }
            ]
        });

        if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
            mainWindow.webContents.focus();
        }

        if (filePath) {
            console.log('File saved to:', filePath);
            // Convert base64 to buffer
            const buffer = Buffer.from(pdfData.split(',')[1], 'base64');
            await writeFile(filePath, buffer);
            return { success: true, path: filePath };
        }
        return { success: false, cancelled: true };
    } catch (error) {
        console.error('Save PDF error:', error);
        return { success: false, error: error.message };
    }
});

ipcMain.handle('get-clients', async () => {
    try {
        const clients = await readClientsFile();
        return { success: true, clients };
    } catch (error) {
        return { success: false, error: error.message, clients: {} };
    }
});

ipcMain.handle('save-clients', async (event, clients) => {
    try {
        await writeClientsFile(clients || {});
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
});

app.on('ready', () => {
    createWindow();
    createMenu();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});
