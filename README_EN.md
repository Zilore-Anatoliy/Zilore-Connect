<div align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/icons/icon-192.png" alt="Zilore Connect" width="84" height="84">
  </a>
  <h1>Zilore Connect</h1>
  <p><strong>Unified Native SSH, SFTP, NetOps &amp; DevOps Workstation for Windows 10 / 11</strong></p>

  <p>
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><img src="assets/badges/version-1.0.0.svg" alt="Release v1.0.0"></a>
    <img src="assets/badges/platform-win10-11.svg" alt="Windows 10 / 11 x64">
    <img src="assets/badges/native-win11.svg" alt="Native GPU Engine">
    <img src="assets/badges/pqc-ssh.svg" alt="Post-Quantum SSH">
    <img src="assets/badges/plugins-15.svg" alt="15 Modules">
  </p>

  <p>
    <a href="https://connect.zilore.app"><strong>Official Website (connect.zilore.app)</strong></a> ·
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><strong>Download v1.0.0</strong></a> ·
    <a href="https://connect.zilore.app/docs.html">Documentation</a> ·
    <a href="https://connect.zilore.app/security.html">Security</a> ·
    <a href="https://connect.zilore.app/changelog.html">Changelog</a> ·
    <a href="README.md">Русская версия</a>
  </p>
</div>

<p align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/screenshots/01-main-explorer.webp" alt="Zilore Connect v1.0.0 — main window: dual-pane explorer and SFTP" width="960">
  </a>
</p>

---

## Built for People and System Administrators

**Zilore Connect** is designed first and foremost for everyday comfort when managing servers — without forced subscriptions, unnecessary clicks, or Electron bloat.

Managing Linux infrastructure on Windows usually means juggling three or four separate utilities for SSH, SFTP, config editing, and monitoring. Zilore Connect unifies everything into one fast native Windows 10/11 desktop workstation: instant startup, full offline readiness, and zero telemetry.

---

## Key Capabilities

| Module | What It Does |
| :--- | :--- |
| **Native GPU Terminal** | DirectWrite rendering with zero WebView2 overhead, full `htop` / `vim` / `tmux` fidelity, pop-out window with `Pin`, local ConPTY, predictive local echo on high-RTT links, and instant roaming reconnect. |
| **Dual-Pane SFTP** | Unified `Ctrl+L` address bar, folder comparison, batch multi-rename, resumable transfers, and automatic I/O adaptation for **NVMe / SSD / HDD** drives. |
| **Server Monitor** | Live CPU, RAM, disk, and network charts, accurate ICMP RTT ping, process manager, **Docker / Podman**, **systemd**, **Cron**, and **UFW** firewall management. |
| **Linux Security Center** | Automated 100-point hardening audit, safe `Dry-Run` preview mode, 1-click remediation commands, and HTML / SARIF compliance reports. |
| **Editor, Archiver & HashTab** | Multi-tab remote SFTP config editor, built-in archiver (ZIP64, AES-256, 7z, tar.zst), and single-pass checksum verification across 8 hash algorithms. |
| **15 Built-in Modules** | Sandboxed extensions for Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, CLO, MikroTik, Keenetic, Hyper-V, vSphere, Citrix, AWS SSM, Azure Bastion, CyberArk, and `Zilore TeamVault`. |

---

## Interface Screenshots

<table>
  <tr>
    <td width="50%">
      <a href="assets/screenshots/02-security-center.webp"><img src="assets/screenshots/02-security-center.webp" alt="Linux Security & Audit Center"></a><br>
      <sub><strong>Linux Security Center:</strong> 20 modules, Dry-Run preview, full-width search &amp; audit</sub>
    </td>
    <td width="50%">
      <a href="assets/screenshots/03-enterprise-plugins.webp"><img src="assets/screenshots/03-enterprise-plugins.webp" alt="Enterprise Hub — 15 Built-in Modules"></a><br>
      <sub><strong>Enterprise Hub:</strong> 15 ready-made modules running in an isolated sandbox with signature checks</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="assets/screenshots/06-server-backup.webp"><img src="assets/screenshots/06-server-backup.webp" alt="Server Backup & Restore Center"></a><br>
      <sub><strong>Server Backup Center:</strong> Web Stack, Docker, Restic/Borg &amp; GFS 3-2-1 retention</sub>
    </td>
    <td width="50%">
      <a href="assets/screenshots/08-settings-themes.webp"><img src="assets/screenshots/08-settings-themes.webp" alt="Settings & 4 Windows 11 Fluent 2 Themes"></a><br>
      <sub><strong>Settings Center:</strong> 4 themes (Auto OS, Light, Dark, OLED) &amp; Fluent 2 typography</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>Show 5 more screenshots (Editor, Cloud Bridge, DNS/Anti-DPI, Diagnostics, Ctrl+K)</strong></summary>
  <br>
  <table>
    <tr>
      <td width="50%">
        <a href="assets/screenshots/04-live-editor.webp"><img src="assets/screenshots/04-live-editor.webp" alt="Built-in Multi-Tab Editor"></a><br>
        <sub><strong>Live Editor:</strong> multi-tab editing, .bak safety backups &amp; always-on-top pin</sub>
      </td>
      <td width="50%">
        <a href="assets/screenshots/05-cloud-bridge.webp"><img src="assets/screenshots/05-cloud-bridge.webp" alt="Cloud Storage & Server Bridge"></a><br>
        <sub><strong>Cloud Bridge:</strong> S3/MinIO, Nextcloud, Google Drive, Yandex Disk &amp; WebDAV</sub>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <a href="assets/screenshots/07-network-diagnostics.webp"><img src="assets/screenshots/07-network-diagnostics.webp" alt="DNS & Network Diagnostics"></a><br>
        <sub><strong>Network Diagnostics:</strong> DoH, SPF/DKIM/DMARC, TCP ports, Traceroute, MTR &amp; iPerf3</sub>
      </td>
      <td width="50%">
        <a href="assets/screenshots/09-dns-antidpi.webp"><img src="assets/screenshots/09-dns-antidpi.webp" alt="Encrypted DNS & Anti-DPI"></a><br>
        <sub><strong>Encrypted DNS &amp; Anti-DPI:</strong> DoH/DoT/DoQ, TLS 1.3 &amp; SSH-over-TLS (443)</sub>
      </td>
    </tr>
    <tr>
      <td colspan="2" align="center">
        <a href="assets/screenshots/10-command-palette.webp"><img src="assets/screenshots/10-command-palette.webp" alt="Command Palette Ctrl+K" width="540"></a><br>
        <sub><strong>Command Palette (Ctrl+K):</strong> instant keyboard search across servers, snippets &amp; tools</sub>
      </td>
    </tr>
  </table>
</details>

---

## Security

* **Post-Quantum Hybrid SSH (`PQC`):** Prioritizes `mlkem768x25519-sha256` and `sntrup761x25519-sha512` with a live `PQC` status badge and fail-closed host key verification (TOFU).
* **Local Encryption & 1-Click Backup:** Windows DPAPI v2 at rest + full encrypted backup/restore of all servers, credentials, and keys into `.zilorevault` (`AES-256-GCM`, `PBKDF2 210,000`), plus KeePass KDBX4 support.
* **Isolated Extension Sandbox:** Connected modules run inside a restricted sandbox with memory/CPU limits and digital signature verification.
* **Zero Telemetry:** All data and logs remain strictly local on your device. See [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md).

---

## Download & Verification

Requirements: **Windows 10 (1809+) or Windows 11 (x64)**. All `.NET 10` runtime components are bundled.

| Package | Description | Download |
| :--- | :--- | :--- |
| **Setup EXE** *(recommended)* | Standard installer with shortcuts and automatic settings backup on upgrade | [Download Latest Release](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |
| **Portable ZIP** | No installation, zero Windows registry writes — ideal for USB drives | [Download Portable ZIP](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |
| **Enterprise MSI + GPO + CLI** | Enterprise deployment with ADMX/ADML policies, 15 `.zpkg` plugins, and `zilore-cli` | [All Release Artifacts](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |

Verify the `SHA-256` checksum in PowerShell against `SHA256SUMS.txt` on the release page:

```powershell
Get-FileHash .\ZiloreConnect_Setup_v1.0.0_win-x64.exe -Algorithm SHA256
```

---

## Documentation & Support

* **User Guide:** [English (`docs/USER_GUIDE_EN.md`)](docs/USER_GUIDE_EN.md) · [Русский (`docs/USER_GUIDE_RU.md`)](docs/USER_GUIDE_RU.md)
* **Administrator Guide (GPO / MSI / TeamVault):** [English (`docs/ADMIN_GUIDE_EN.md`)](docs/ADMIN_GUIDE_EN.md) · [Русский (`docs/ADMIN_GUIDE_RU.md`)](docs/ADMIN_GUIDE_RU.md)
* **Keyboard Shortcuts:** [English (`docs/KEYBOARD_SHORTCUTS_EN.md`)](docs/KEYBOARD_SHORTCUTS_EN.md) · [Русский (`docs/KEYBOARD_SHORTCUTS_RU.md`)](docs/KEYBOARD_SHORTCUTS_RU.md)
* **License & Legal:** [EULA (EN)](legal/License_EN.txt) · [Лицензия (RU)](legal/License_RU.txt) · [Third-Party Notices](legal/THIRD-PARTY-NOTICES.txt)
* **Corporate Portal:** [connect.zilore.app](https://connect.zilore.app) · [Documentation](https://connect.zilore.app/docs.html) · [Security Center](https://connect.zilore.app/security.html) · [Privacy](https://connect.zilore.app/privacy.html)
* **Support & Bug Reports:** [GitHub Issues](https://github.com/Zilore-Anatoliy/Zilore-Connect/issues) · `support@zilore.app`
