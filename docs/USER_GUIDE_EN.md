# Zilore Connect — Complete User Guide

**Zilore Connect** is a fast native Windows 10/11 client combining a dual-pane file explorer (Windows + SFTP), HyperTTY terminal, 120 FPS code & log editor (HyperEditor), archiver, SSH key studio, live server monitor, Docker/systemd manager, database browser, cloud storage bridge, RDP, and VNC in one clean Fluent 2 workspace.

This guide is designed for everyday users, developers, system administrators, and owners of servers and network equipment.

> **Quick Help:** press **`F1`** in the main window to open this guide, or **`Shift+F1`** for the complete keyboard & mouse shortcuts reference.

---

## Table of Contents

1. [Installation & First Launch](#1-installation--first-launch)
2. [Windows 11 Themes & Per-Theme Day / Night Mode](#2-windows-11-themes--per-theme-day--night-mode)
3. [Connect to Your Server in 2 Minutes](#3-connect-to-your-server-in-2-minutes)
4. [Dual-Pane File Explorer & SFTP Transfers](#4-dual-pane-file-explorer--sftp-transfers)
5. [HyperTTY v3.0 Terminal, Split Panes & QR Codes (PNG)](#5-hypertty-v30-terminal-split-panes--qr-codes-png)
6. [Built-in Code & Huge Log Editor (HyperEditor)](#6-built-in-code--huge-log-editor-hypereditor)
7. [Archiver Pro & File Checksums (HashTab)](#7-archiver-pro--file-checksums-hashtab)
8. [Live Server Monitor, Docker, systemd & Databases](#8-live-server-monitor-docker-systemd--databases)
9. [SSH-Keygen Pro: Key Generation, Conversion & Backup](#9-ssh-keygen-pro-key-generation-conversion--backup)
10. [Remote Desktop (RDP & VNC), SSH Tunnels & Clouds](#10-remote-desktop-rdp--vnc-ssh-tunnels--clouds)
11. [Security, Profile Vault & Moving Settings](#11-security-profile-vault--moving-settings)
12. [Troubleshooting & FAQ](#12-troubleshooting--faq)

---

## 1. Installation & First Launch

Zilore Connect comes in two ready-to-use editions:
* **Standard Installer (`ZiloreConnect_Setup.exe`):** installs per-user without admin rights into `%LocalAppData%\Programs\ZiloreConnect`, supports OTA updates and clean uninstallation with optional profile backup.
* **Portable Edition (`Portable ZIP`):** extract to a USB drive or any folder. Because `portable.flag` sits next to `ZiloreConnect.exe`, all profiles, keys, and settings are kept locally inside `.\PortableData` with zero Windows Registry footprint.

---

## 2. Windows 11 Themes & Per-Theme Day / Night Mode

Open **Settings → 2. Explorer, Tray & PTY** (`Ctrl+,`, then `Ctrl+2`).

### 2.1 Native Windows 11 System Themes
* **OS Auto (`System`):** follows Windows 11 light/dark appearance automatically.
* **Light (`Light`):** authentic Windows 11 neutral light palette (`#F3F3F3` / `#FFFFFF`).
* **Dark (`Dark`):** authentic Windows 11 neutral dark charcoal (`#202020` / `#2C2C2C`).
* **OLED (`Oled`):** true pitch-black `#000000` with crisp neutral outlines for OLED displays.

### 2.2 Per-Theme Day / Night Mode
Under **Per-Theme Day / Night Mode**, pick how the active theme adapts to ambient lighting:
* **Standard (`Off`):** base theme palette.
* **Day Mode (`Day`):** crisp daytime clarity.
* **Night Mode (`Night`):** glare-free eye-care tone tailored to each theme (warm paper on Light, deep midnight charcoal on Dark, softened contrast on OLED).
* **Auto Schedule (`Auto`):** automatically switches between Day and Night tone (default `07:00 – 20:00`).

### 2.3 Windows 11 System Accent & Font Smoothing
* Choose **Windows 11 System Accent** to sync with your Windows accent color, or pick a custom accent preset.
* Adjust **UI Font Scale (`90% – 125%`)** and **Font Smoothing (`ClearType` / `Grayscale` / `Auto`)** with instant live preview right inside the card.

---

## 3. Connect to Your Server in 2 Minutes

1. Open **Settings** (`Ctrl+,`) → **1. Servers & Profiles**.
2. Click **"+ New"** and enter **Profile Name**, **Group / Folder**, **Host / IP**, **Port** (`22`), **Username**, and **Auth Mode** (`Auto`, `Key Only`, `Password Only`, `Key + Password`).
3. **Add an SSH Key:** click **"Browse key..."** or **drag and drop** your private key file (`.pem`, `.ppk`, `id_ed25519`) directly onto the Settings window. If you accidentally drop a `.pub` file, Zilore Connect automatically resolves the matching private key in the same folder.
4. Optional: select a **Bastion Host (ProxyJump)** or enable **System SSH-Agent**.
5. Click **"Ping Test"**, then **"Save Profile"** and **"Connect"**.

> **TOFU Fingerprint Verification:** on first connect, Zilore Connect stores the server's SHA-256 host key fingerprint and warns you if it ever changes unexpectedly.

---

## 4. Dual-Pane File Explorer & SFTP Transfers

* **Left Pane:** local Windows drives and folders.
* **Right Pane:** remote SFTP filesystem.
* **Tabs & Mouse Navigation:** `Ctrl+T` opens a new tab, `Ctrl+W` closes it, and **Mouse Back / Forward** side buttons navigate folder history in the active pane.
* **Instant Filter (`Ctrl+F`) & Tiles View:** filter large directories instantaneously or switch to tile thumbnails. Over **150+ extensions** are highlighted with clean Windows 11 category icons and badges.
* **Drag & Drop + Marquee Selection:** drag files between panes or straight from Windows Explorer; drag a selection box on empty space to select multiple items. For directories containing hundreds of small files, right-click → **Upload via TAR Stream** to pack and unpack on the fly.
* **Commander Tools (`⋯` menu):** Multi-Rename (`Ctrl+M`), Folder Size Calculator (`Alt+Shift+Enter`), Duplicate Finder (`Ctrl+Shift+U`), and Directory Mirror / Sync (`Ctrl+Shift+Y`) with `Dry-Run` preview.

---

## 5. HyperTTY v3.0 Terminal, Split Panes & QR Codes (PNG)

Click **Console** on the top toolbar to toggle the terminal workspace.
* **SSH PTY & Local ConPTY:** use remote SSH shells or launch local PowerShell / CMD / WSL tabs.
* **Split Panes & 2×2 Grid:** right-click the terminal to split horizontally, vertically, or into a 2×2 grid.
* **Live Log Tools:** Search (`Ctrl+Shift+F`), Live Log Filter, Timestamps `[HH:mm:ss]`, Stream Pause (`Ctrl+Shift+Space`), Bookmarks (`F2`/`Shift+F2`), Privacy Mode (`Ctrl+Shift+P` to redact secrets on screen), and `asciinema (.cast)` recording.

### Crisp Terminal QR Codes, Viewer & PNG Export
When a console tool prints a QR code (such as `qrencode`, `oathtool`, or a 2FA TOTP authenticator):
1. **Automatic 1:1 Grid:** Zilore Connect detects the QR block and switches to `lineHeight = 1.0` with seamless custom block glyphs so there are zero horizontal line gaps.
2. **QR Code Button & Viewer:** click the **QR Code** button in the top-right corner of the terminal (or right-click → **Inspect / Save QR Code (PNG)**).
3. Inside the modal viewer you get a razor-sharp black-on-white QR code with a clean 4-module quiet zone plus **Zoom (`−` / `+`)**, **Invert**, **1:1 Grid toggle**, **Copy PNG**, and **Save PNG...** (native Windows Save dialog).

---

## 6. Built-in Code & Huge Log Editor (HyperEditor)

Press `F4` (or double-click any text/config file) to open **HyperEditor** (`Ctrl+Shift+E`):
* **120 FPS Piece Table Engine:** opens multi-megabyte server logs and configs smoothly with minimal RAM.
* **Direct Remote Editing:** pressing `Ctrl+S` atomically uploads changes straight back over SFTP.
* **Features:** syntax highlighting (`JSON`, `YAML`, `TOML`, `INI`, `Bash`, `PowerShell`, `Nginx`, `SQL`, `C#`, `Python`, `JS/TS`), RegExp Find & Replace (`Ctrl+F`), Go to Line (`Ctrl+G`), Hex Viewer, File Diff (`Ctrl+Shift+F`), and hidden Bidi character protection.

---

## 7. Archiver Pro & File Checksums (HashTab)

* **Archiver Pro (Right-Click → Archives & Encryption):** create, browse, and extract `ZIP`, `ZIP64`, `7z`, `TAR.GZ`, `TAR.ZST`, `RAR`, multi-volume sets, AES-256 encrypted archives, GF(256) recovery records (`.zrec`), and `ISO` images.
* **HashTab (`Ctrl+Shift+X`):** single-pass `CRC32`, `MD5`, `SHA-1`, `SHA-256`, and `SHA-512` checksums for local/remote files, batches, and text/HMAC with instant clipboard comparison.

---

## 8. Live Server Monitor, Docker, systemd & Databases

* **Live Monitor:** real-time CPU, RAM, Swap, Disk, and Network telemetry, Processes (`SIGTERM`/`SIGKILL`), Listening Ports, `journalctl`, `cron`, `UFW`, and 11-point Server Health Diagnostics.
* **Docker & systemd (`Ctrl+Shift+D`):** start, stop, restart, and inspect logs of containers and systemd services in one click.
* **Database Browser (`Ctrl+Shift+B`):** query **PostgreSQL**, **MySQL/MariaDB**, **SQLite**, and **Redis** (`Ctrl+Enter` to run).
* **Network Tools:** DNS/Ports/MTR/Throughput (`Ctrl+Shift+I`), SSL Inspector (`Ctrl+Shift+T`), LAN Scanner (`Ctrl+Shift+G`).
* **Server Backup (`Ctrl+Shift+A`) & Snippets (`Ctrl+Shift+R`):** schedule automated directory backups to your PC or cloud drive and run saved shell snippets via `Ctrl+K` or across multiple hosts.

---

## 9. SSH-Keygen Pro: Key Generation, Conversion & Backup

Press **`Ctrl+Shift+K`** (or **Settings → 7. SSH-Keygen Pro**):
* Generate `Ed25519`, `ECDSA`, and `RSA` keys, convert **OpenSSH ↔ PuTTY PPK v3**, audit key security, and export encrypted `.zsshbak` key vaults.

---

## 10. Remote Desktop (RDP & VNC), SSH Tunnels & Clouds

* **RDP (`Ctrl+Shift+P`) & Offline HTML5 VNC (`Ctrl+Shift+V`):** full-screen (`F11`), screenshots, Virtual Media ISO mounting, and optional SSH-tunneled RDP without exposing port 3389.
* **SSH Tunnels:** visual Local (`-L`), Remote (`-R`), and Dynamic SOCKS5 (`-D`) port forwarding.
* **Cloud Storage (`Ctrl+Shift+C`):** connect S3, WebDAV, Google Drive, OneDrive, Dropbox, MEGA, Yandex Disk, and Mail.ru Cloud directly to your PC or SFTP server.

---

## 11. Security, Profile Vault & Moving Settings

* **DPAPI v2 (`ZDP2`):** all saved passwords (SSH, Clouds, DB, VNC) are encrypted locally under your Windows user account.
* **App Lock, 2FA TOTP & Screen Capture Protection:** configure in **Settings → 3. Security & Vault**.
* **Encrypted DNS (DoH / DoT / DoQ) & TLS 1.3:** configure in **Settings → 4. DNS & TLS**.
* **Migrate to Another PC:** export all profiles as `.zilorevault` or your entire configuration as `.zcfg` (AES-256-GCM) and drag-and-drop the file into Settings on the new machine.

---

---

## 13. Complete Settings Center Reference (`Ctrl+,`)

Settings Center is organized into 7 modular sections (`Ctrl+1` .. `Ctrl+7`, instant search `Ctrl+F`):

| Section | Key Options | Performance & Security Tips |
| :--- | :--- | :--- |
| **1. Servers & Profiles (`Ctrl+1`)** | Host, port, auth mode (`Auto` / `KeyOnly` / `PasswordOnly`), ProxyJump, environment tags (`[PROD]`/`[STAGING]`/`[DEV]`), `EnableLegacySshCompat`, `AutoConnectCommand`, `SecretReferenceUri` (`teamvault://` / `cyberark://`) | Use `KeyOnly` + `Prod` tag for production servers (auto `.cast` recording & safety banner). For Blind Connect, set `teamvault://...` or `cyberark://...`. |
| **2. Explorer, Tray & PTY (`Ctrl+2`)** | Windows 11 themes (`System` / `Light` / `Dark` / `OLED`), **Day / Night** tone, UI scale (`90%–125%`), font smoothing, `MaxConcurrentSftpTransfers`, bandwidth cap, tray behavior | For NVMe SSDs keep `MaxConcurrentSftpTransfers = 3..4` — `SftpTransferEngineService` and `HighThroughputFileCopyEngine` automatically tune `256 KB – 4 MB` `SequentialScan` buffers with NTFS pre-allocation. |
| **3. Security & Vault (`Ctrl+3`)** | Master App Lock, 2FA TOTP, Screen Capture Protection, strict SSH ciphers (`PreferStrictSshKexAndCiphers`), audit log, `.zilorevault` / `.zcfg` encrypted export | Keep strict ciphers enabled globally; enable per-profile `EnableLegacySshCompat` only for legacy Cisco switches. |
| **4. DNS & TLS (`Ctrl+4`)** | Encrypted DNS (**DoH / DoT / DoQ**), **TLS 1.3 Strict**, Anti-DPI fragmentation, SSH-over-TLS (`443`), IPv4/IPv6 preference | Use **Test TLS 1.3 & DNS** to verify resolution and handshake immediately. |
| **5. Scripts & Tunnels (`Ctrl+5`)** | User PowerShell/Bash scripts, snippet templates (`${REMOTE_PATH}`, `${HOST}`, `${USER}`), auto-start SSH tunnels (`-L` / `-R` / `-D`) | Trigger any snippet directly from Command Palette **`Ctrl+K`**. |
| **6. Advanced & Policies (`Ctrl+6`)** | OTA & CRL endpoints, active corporate GPO / `policy.json`, modular settings for Editor (39), Archiver (38), Explorer (36), and Server Backup | Reset individual modules safely without losing saved connection profiles. |
| **7. SSH-Keygen Pro (`Ctrl+7`)** | Default key algorithm (`Ed25519` / `ECDSA` / `RSA`), key rotation thresholds, and encrypted `.zsshbak` backups | Prefer **Ed25519** with OpenSSH `bcrypt_pbkdf` encryption. |

---

## 14. NetOps Console: Serial (COM), XMODEM & Telnet (RFC 854)

Open **Tools → Network & Diagnostics → Serial (COM) / Telnet Console** (or `Ctrl+K` → `COM`):
* **Overlapped Async Serial / COM:** zero-blocking Win32 async COM I/O (`300 – 921600` baud, `RTS/CTS`, `XON/XOFF`, `DTR/DSR`), automatic USB-UART discovery (`FTDI`, `CP210x`, `CH340`, `PL2303`), hardware **`Send BREAK` (250 ms)**, **`DTR` / `RTS`** toggles, Cisco quick commands (`terminal length 0`, `show running-config`), and **XMODEM-CRC16 / XMODEM-1K / YMODEM** firmware/config transfers.
* **Telnet (RFC 854) & Raw TCP:** stateful IAC negotiation (`NAWS`, `TTYPE`, `SGA`, `ECHO`) with loop protection and unencrypted channel badge (governable via GPO `BlockUnencryptedTelnet`).

---

## 15. Plugin SDK v3.0, Module Marketplace (`.zpkg`) & Zero-Disk Blind Connect

Install and update `.zpkg` modules with **zero host rebuilds or restarts** via **Enterprise Hub (`Ctrl+Shift+H`) → SIEM & Plugin SDK → Marketplace (`.zpkg`)** or **Install `.zpkg`**:
* **Cloud & Virtualization (`Cloud Infrastructure Center`):** `CLO Cloud (API v2)`, `Timeweb Cloud`, `Selectel Cloud (VPC)`, `Hetzner Cloud`, `Proxmox VE`, `VMware vSphere / vCenter`, `Microsoft Azure (Bastion / ARM)`.
* **Network Equipment, VDI & Enterprise PAM (`Module Workspace`):** `MikroTik RouterOS v7`, `Keenetic / Netcraze (NDMS RCI)`, `Microsoft Hyper-V`, `Citrix StoreFront / DaaS`, `AWS SSM Session Manager`, `CyberArk PAM`, and `Zilore Team Vault Client` (E2EE / OIDC / SAML2 / Blind Connect).

---

## 12. Troubleshooting & FAQ

* **Permission denied (publickey):** make sure the profile points to the **private** key (not `.pub`) and that your public key is in `~/.ssh/authorized_keys` with `chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys`.
* **QR code in terminal looks stretched or gapped:** click the **QR Code** button in the top-right corner of the terminal (or right-click → **Inspect / Save QR Code (PNG)**) to view, zoom, copy, or save a crisp PNG.
* **Where are settings & logs stored?** `%LocalAppData%\ZiloreConnect` (Standard) or `.\PortableData` (Portable). Click **Open Folder** at the bottom of Settings.
* **How to find any tool or setting fast?** Press **`Ctrl+K`** (Command Palette) in the main window or **`Ctrl+F`** inside Settings.
