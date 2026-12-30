# Learning resources homepage

The landing page links to the Computer Hardware, Robot Farmer, Linux Terminal and English Tenses sites. Its source is in `frontend/html/index.html` and `frontend/css/index.css`. The homepage build assembles the landing page and all four sites in this folder's `dist/`.

## Build and serve

Use Node.js 22.12 or newer. Run these commands from `homepage/` in PowerShell.

```powershell
npm.cmd ci
npm.cmd --prefix ../cs/hardware ci
npm.cmd --prefix ../cs/cs_farmer ci
npm.cmd --prefix ../cs/terminal ci
npm.cmd --prefix ../english ci
npm.cmd run build
npm.cmd run preview
```

Open the URL printed by Vite. The first terminal build downloads the emulator firmware and Linux image if they are missing.

| Route | Workbook |
| --- | --- |
| `/` | Homepage |
| `/hardware/` | Computer Hardware |
| `/cs_farmer/` | Robot Farmer |
| `/terminal/` | Linux Terminal |
| `/english/` | English Tenses |

For deployment, publish the contents of `homepage/dist/` to a static host that serves `index.html` for directory URLs. Keep all four site directories beside the homepage. Use a trailing slash for a site hosted under a URL prefix.

The existing Axum scaffold is in `backend/`. Shared browser test commands are in the [repository README](../README.md).
