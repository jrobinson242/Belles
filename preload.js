const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
    versions: process.versions,
    savePDF: (pdfData, filename, clientName) => ipcRenderer.invoke('save-pdf', { pdfData, filename, clientName }),
    getClients: () => ipcRenderer.invoke('get-clients'),
    saveClients: (clients) => ipcRenderer.invoke('save-clients', clients)
});
