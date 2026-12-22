<div align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/icons/icon-192.png" alt="Zilore Connect" width="84" height="84">
  </a>
  <h1>Zilore Connect</h1>
  <p><strong>Unified Native SSH, SFTP, NetOps &amp; DevOps Workstation for Windows 10 / 11</strong></p>

  <p>
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><img src="assets/badges/version-1.0.0.svg" alt="Release v1.0.0 GA"></a>
    <img src="assets/badges/platform-win10-11.svg" alt="Windows 10 / 11 x64">
    <img src="assets/badges/dotnet-10.svg" alt=".NET 10 Native">
    <img src="assets/badges/pqc-ssh.svg" alt="Post-Quantum SSH mlkem768x25519">
    <img src="assets/badges/sdk-4.1.svg" alt="15 Plugins SDK v4.1">
    <img src="assets/badges/tests-2765.svg" alt="2,765+ Tests PASS">
  </p>

  <p>
    <a href="https://connect.zilore.app"><strong>Official Website (connect.zilore.app)</strong></a> ·
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><strong>Download v1.0.0</strong></a> ·
    <a href="RELEASE_NOTES_v1.0.0.md">Release Notes</a> ·
    <a href="README.md">Русская версия</a>
  </p>
</div>

<p align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/img/og-preview.png" alt="Zilore Connect — interface and capabilities preview" width="900">
  </a>
</p>

---

## Why Zilore Connect

Managing Linux servers on Windows usually means juggling separate terminal, SFTP, config editor, and monitoring tools — or running heavy Electron apps that consume hundreds of megabytes of RAM.

**Zilore Connect** brings everything together into one fast native **.NET 10** desktop workstation: no account registration, no cloud lock-in, and zero background telemetry.

---

## Key Capabilities

| Module | What It Does |
| :--- | :--- |
| **Native GPU Terminal** | DirectWrite rendering with zero WebView2 overhead, full `htop` / `vim` / `tmux` fidelity, pop-out window with `Pin`, local ConPTY, predictive local echo on high-RTT links, and instant roaming reconnect. |
| **Dual-Pane SFTP** | Unified `Ctrl+L` address bar, folder comparison, batch multi-rename, resumable transfers, and automatic I/O adaptation for **NVMe / SSD / HDD** drives. |
| **Server Monitor** | Live CPU, RAM, disk, and network charts, accurate ICMP RTT ping, process manager, **Docker / Podman**, **systemd**, **Cron**, and **UFW** firewall management. |
| **Linux Security Center** | Automated 100-point hardening audit, safe `Dry-Run` preview mode, 1-click remediation commands, and HTML / SARIF compliance reports. |
| **Editor, Archiver & HashTab** | Multi-tab remote SFTP config editor, built-in archiver (ZIP64, AES-256, 7z, tar.zst), and single-pass checksum verification across 8 hash algorithms. |
| **15 SDK v4.1 Plugins** | Sandboxed extensions for Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, CLO, MikroTik, Keenetic, Hyper-V, vSphere, Citrix, AWS SSM, Azure Bastion, CyberArk, and `Zilore TeamVault`. |

---

## Security

* **Post-Quantum Hybrid SSH (`PQC`):** Prioritizes `mlkem768x25519-sha256` and `sntrup761x25519-sha512` with a live `PQC` status badge and fail-closed host key verification (TOFU).
* **Local Encryption & 1-Click Backup:** Windows DPAPI v2 at rest + full encrypted backup/restore of all servers, credentials, and keys into `.zilorevault` (`AES-256-GCM`, `PBKDF2 210,000`), plus KeePass KDBX4 support.
* **Isolated Plugin Sandbox (SDK v4.1):** Out-of-process `PluginWorker` with Windows `Low-IL` restricted tokens, `JobObject` CPU/RAM quotas, and publisher SHA-256 certificate pinning.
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
* **Support & Bug Reports:** [GitHub Issues](https://github.com/Zilore-Anatoliy/Zilore-Connect/issues) · `support@zilore.app` · [https://connect.zilore.app](https://connect.zilore.app)
