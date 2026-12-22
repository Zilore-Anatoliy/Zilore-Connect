# Zilore Connect — Complete Keyboard Shortcuts & Mouse Reference

All shortcuts below are verified against **Zilore Connect v1.0.0**.
Open this reference inside the app with **`Shift+F1`** (open the User Guide with **`F1`**).

---

## 1. Global Main Window Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `F1` | Open Offline User Guide |
| `Shift+F1` | Open Keyboard Shortcuts Reference |
| `Ctrl+K` | Command Palette (search servers, snippets, and all tools) |
| `Ctrl+,` | Open Control & Settings Center |
| `Ctrl+H` | Toggle hidden & system files (`.dot`) in both panes |
| `Ctrl+M` | Multi-Rename Tool |
| `Ctrl+Shift+O` | License & Activation |

---

## 2. Quick Tool Launchers (`Ctrl+Shift+...`)

| Shortcut | Module |
| :--- | :--- |
| `Ctrl+Shift+K` | **SSH-Keygen Pro** (Ed25519/ECDSA/RSA, PPK v3 converter, audit, `.zsshbak`) |
| `Ctrl+Shift+S` | **Linux Security Center** (CIS/CVE audit, Firewall, Fail2Ban) |
| `Ctrl+Shift+D` | **Docker & systemd Manager** |
| `Ctrl+Shift+B` | **Database Browser** (PostgreSQL, MySQL, SQLite, Redis) |
| `Ctrl+Shift+A` | **Server Backup & Restore** |
| `Ctrl+Shift+R` | **Multi-Script Runner** |
| `Ctrl+Shift+I` | **DNS & Network Diagnostics** (DNS, Ports, MTR, SpeedTest, Sockets) |
| `Ctrl+Shift+T` | **SSL / TLS Certificate Inspector** |
| `Ctrl+Shift+G` | **LAN Scanner** |
| `Ctrl+Shift+J` | **NetOps Console (Serial / COM, XMODEM, Telnet, Raw TCP)** |
| `Ctrl+Shift+W` | **Device Module Workspace (MikroTik / Keenetic / Hyper-V / Citrix / AWS SSM / CyberArk / Team Vault)** |
| `Ctrl+Alt+T` | **Toggle Unified Workspace Tabs Mode (Dock / Undock tools inside MainWindow)** |
| `Ctrl+Shift+C` | **Cloud Storage Bridge** (S3, WebDAV, Google Drive, OneDrive, MEGA, Yandex Disk, etc.) |
| `Ctrl+Shift+V` | **Offline HTML5 VNC Viewer** |
| `Ctrl+Shift+P` | **RDP Client** |
| `Ctrl+Shift+H` | **Enterprise Hub** (Policies, Plugins, Integrations) |
| `Ctrl+Shift+E` | **Built-in Code Editor (HyperEditor 120 FPS)** |
| `Ctrl+Shift+F` | **File Diff Comparison** (Main Window) / **Terminal Buffer Search** (Terminal focused) |
| `Ctrl+Shift+Y` | **Folder Sync (Directory Mirror)** |
| `Ctrl+Shift+U` | **Duplicate Files Finder** |
| `Ctrl+Shift+X` | **File Checksums (HashTab: CRC32, MD5, SHA-1, SHA-256, SHA-512)** |
| `Ctrl+Shift+L` | **Diagnostics & Crash Logs Viewer** |

---

## 3. Dual-Pane Explorer (Local Windows + Remote SFTP)

| Shortcut / Gesture | Action |
| :--- | :--- |
| `Enter` / Double-Click | Open folder / edit text file in HyperEditor / launch file |
| `Backspace` / `Alt+Up` | Navigate up to parent directory |
| `Alt+Left` / `Alt+Right` | Navigate Back / Forward in active pane history |
| `Mouse Back` / `Mouse Forward` | Side mouse buttons (`XButton1` / `XButton2`): history Back / Forward |
| `Ctrl+T` / `Ctrl+W` | Open new tab / close current Explorer tab |
| `F2` | Rename selected file or folder |
| `F3` | Quick View / Read-only view |
| `F4` | Open file in HyperEditor |
| `F5` | Transfer selected items to opposite pane (Upload / Download) |
| `F6` | Move selected items to another folder |
| `F7` | Create new folder |
| `Del` | Delete selected items |
| `Insert` | Toggle selection and advance to next row |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copy / Cut / Paste (works both locally and in-server over SFTP) |
| `Ctrl+F` | Focus instant filter box in active pane |
| `Ctrl+L` / `Alt+D` | Focus path bar |
| `Alt+C` | Copy full path of selected file or folder |
| `Alt+Enter` | Windows File Properties |
| `Alt+Shift+Enter` | Calculate folder sizes in current directory |
| `Shift+F10` / `Apps` | Open context menu |
| `Esc` | Clear filter or selection |
| **Drag on empty space** | Marquee box multi-selection |
| **Drag & Drop** | Upload to SFTP, download to PC, move across tabs, or drop from Windows Explorer |

---

## 4. HyperTTY v3.0 Terminal (SSH PTY & Local ConPTY)

| Shortcut / Action | Action |
| :--- | :--- |
| `Ctrl+Shift+C` / `Ctrl+Shift+V` | Copy selection / Safe Bracketed Paste |
| `Ctrl+C` (with selection) | Smart copy without sending `SIGINT` (sends `SIGINT` when nothing is selected) |
| `Ctrl+Shift+F` | Search terminal scrollback (`Aa` match case & `.*` RegExp) |
| `Ctrl+Shift+Space` | Pause / Resume live output stream |
| `Ctrl+Shift+P` | Toggle Privacy Mode (redact secrets on screen) |
| `F2` / `Shift+F2` | Jump to next / previous line bookmark |
| `Ctrl+Plus` / `Ctrl+Minus` / `Ctrl+0` | Zoom In / Zoom Out / Reset terminal font size |
| **QR Code** button / Right-Click → **QR** | Open crisp QR Code Viewer (zoom, invert, copy PNG, save PNG) |
| Right-Click → **1:1 QR Grid** | Toggle zero-gap `lineHeight 1.0` terminal grid |
| `Esc` | Close QR Viewer modal, search bar, or live filter |

---

## 5. Built-in Code Editor (HyperEditor)

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+S` | Atomic save (auto-uploads remote SFTP files) |
| `Ctrl+Shift+S` | Save copy as... |
| `Ctrl+F` | Find & Replace (plain text & RegExp) |
| `Ctrl+G` | Go to Line |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |

---

## 6. Control & Settings Center (`Ctrl+,`)

| Shortcut / Gesture | Action |
| :--- | :--- |
| `Ctrl+1` .. `Ctrl+7` | Switch directly to Settings sections 1–7 |
| `Ctrl+F` | Focus live settings search |
| `Ctrl+S` | Apply settings without closing |
| `Ctrl+Shift+S` | Apply and close Settings |
| `F1` | Open Settings & Administration Guide |
| `Esc` | Clear search or close Settings |
| **Drag & Drop onto Settings** | Quick-import SSH private keys (`.pem`, `.ppk`, `id_*`), config bundles (`.zcfg`), vaults (`.zilorevault`), and licenses (`.lic`) |

---

## 7. Database Browser & VNC

| Shortcut | Module & Action |
| :--- | :--- |
| `Ctrl+Enter` | **Database Browser:** execute SQL / Redis query |
| `F11` | **Offline VNC Viewer:** toggle fullscreen mode |

---

## 8. Quick-Launch v1.0.0 Modules via Command Palette (`Ctrl+K`)

| Tag in `Ctrl+K` | Module |
| :--- | :--- |
| `COM` | **NetOps Console:** Serial (COM), XMODEM/YMODEM, Telnet (RFC 854), Raw TCP |
| `NET` | **Declarative Module Workspace (SDK v3.0):** MikroTik RouterOS, Keenetic / Netcraze, Hyper-V, Citrix, AWS SSM, CyberArk PAM, Team Vault |
| `SDK` | **Plugin Marketplace (`.zpkg` Catalog):** 1-click install of official & corporate Team Vault modules |
| `CLOUD` | **Cloud Infrastructure Center:** CLO, Timeweb, Selectel, Hetzner, Proxmox VE, VMware vSphere, Azure Bastion |
