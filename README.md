# Belles Invoice Generator - Windows Desktop App

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher) - Download from [nodejs.org](https://nodejs.org)

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the app in development mode:**
   ```bash
   npm start
   ```

3. **Build Windows installer/portable exe:**
   ```bash
   npm run build:win
   ```

### Building for Distribution

After running the build command, you'll find:
- **NSIS Installer**: `dist/Belles Invoice Generator Setup.exe` (full installer)
- **Portable**: `dist/Belles Invoice Generator.exe` (standalone executable)

The installer will:
- Create a Start Menu shortcut
- Create a Desktop shortcut
- Allow users to choose installation location
- Include uninstall option

### Features

✓ Professional invoice generation
✓ Client management with persistent storage
✓ PDF export with proper naming
✓ JSON import/export for client data
✓ Embedded client support
✓ Form validation
✓ Windows desktop integration
✓ Offline functionality (no internet required)

### Data Storage

Client data is stored locally in:
- `%APPDATA%\Belles Invoice Generator\` (after installation)

All data remains on your computer - nothing is sent to the cloud.

### File Structure

```
InvoiceProject/
├── package.json          # Project metadata & build config
├── main.js              # Electron main process
├── preload.js           # Security context bridge
├── index.html           # Your invoice app (renamed from bellesinvoice.html)
├── icon.ico             # App icon
└── dist/                # Built executables (generated after build)
```

### First-Time Setup

1. Clone or extract this folder
2. Open PowerShell/Command Prompt in this folder
3. Run: `npm install`
4. Run: `npm start`

That's it! The app should launch.
