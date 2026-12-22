# Zilore Connect — Advanced Configuration, Automation & Security Guide

This document covers advanced capabilities of the **Zilore Connect application itself**: unattended Windows deployment and clean removal, Group Policy (GPO/MSI), built-in Linux Security Center, `zilore-cli` automation, local data protection, and diagnostics.

---

## 1. Silent Deployment & Clean Uninstallation

### 1.1 Setup.exe (Per-User / Portable / Deep-Clean)
```powershell
# Silent per-user install (no admin rights required)
ZiloreConnect_Setup.exe /VERYSILENT /NORESTART /SUPPRESSMSGBOXES

# Portable deployment to a target directory
ZiloreConnect_Setup.exe /VERYSILENT /PORTABLE=1 /DIR="D:\Tools\ZiloreConnect"

# Silent uninstall with verified ZIP profile backup & full cache cleanup
unins000.exe /VERYSILENT /BACKUP="D:\Backups\zilore_profiles.zip" /PURGE=1 /DEEPCLEAN=1
```

### 1.2 Enterprise MSI v2.0 (Intune / SCCM / GPO)
```powershell
msiexec /i "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart ALLUSERS=1
msiexec /i "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart ALLUSERS=1 ADDLOCAL=ProductFeature,GpoTemplatesFeature
msiexec /x "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart
```

---

## 2. System Requirements

* **OS:** Windows 10 (build `17763` / 1809+) or Windows 11 (`x64`).
* **.NET 10 Desktop Runtime:** bundled inside self-contained `ZiloreConnect.exe`.
* **Visual C++ 2015–2022 Redistributable (x64):** required by native `ZiloreConnect.NativeGuard.dll` (checked automatically by the installer).
* **Microsoft Edge WebView2 Runtime:** powers the embedded HyperTTY terminal and HTML5 VNC viewer.

---

## 3. Group Policy (ADMX / ADML)

Templates in `Installer\GPO\ZiloreConnect.admx` (`en-US` / `ru-RU`) configure `HKLM\SOFTWARE\Policies\Zilore\ZiloreConnect` (or a local `policy.json` beside `ZiloreConnect.exe`):

| Policy Setting | Description |
| :--- | :--- |
| `EnterpriseLicenseKey` | Centralized volume/site license activation |
| `AcceptEulaForOrganization` | Suppress first-run EULA prompt on managed workstations |
| `EnforceSignedPluginsOnly` | Allow only Authenticode-signed SDK plugins |
| `DisableConfigExport` | Prevent users from exporting profiles and config bundles |
| `DisallowCustomBackupHooks` | Block custom pre/post shell hooks in backup jobs |
| `LockedOtaManifestUrl` | Pin OTA update checks to an approved HTTPS endpoint |
| `BlockUnencryptedTelnet` | Block all unencrypted Telnet (RFC 854) and Raw TCP console connections |

Inspect active policies or export a template `policy.json` under **Settings → 6. Advanced & Policies**.

---

## 4. Application Security & Data Protection

* **5/5 Secret Stores on DPAPI v2 (`ZDP2`):** SSH profiles, cloud accounts, DB favorites, VNC profiles, and license state use Windows DPAPI with `BuildNativeGuard v2.0` domain entropy and `CryptographicOperations.ZeroMemory`.
* **BuildNativeGuard v2.0 (`ZiloreConnect.NativeGuard.dll`):** NativeAOT x64 binary (`ASLR`, `HighEntropyVA`, `DEP`, `CET`) providing Process DACL read-memory shielding, `.text` SHA-256 verification, and Win32 API hook detection with zero UI FPS impact.
* **App Lock, 2FA TOTP & Screen Capture Shield:** configurable under **Settings → 3. Security & Vault**.
* **Encrypted DNS (DoH / DoT / DoQ) & TLS 1.3:** configurable under **Settings → 4. DNS & TLS** with built-in diagnostics.
* **Safe File & URI Handling:** `ReparsePoint` symlink blocking on deletion/import, executable launch prompts, and confirmation before opening unencrypted LAN `http://` links.

---

## 5. Linux Security Center, Multi-Script & `zilore-cli`

* **Linux Security Center (`Ctrl+Shift+S`):** runs `118+` compliance & hardening checks (SSH, permissions, sysctl, Firewall/UFW, Fail2Ban, Docker, CVE/FIM) with HTML and **SARIF 2.1.0** export.
* **Multi-Script Runner (`Ctrl+Shift+R`) & Playbook Studio:** execute maintenance scripts across server fleets with per-host status logs.
* **Headless `zilore-cli`:** automate backups, vault verification (`.zilorevault` / `.kdbx`), file hashing, and reporting from Windows Task Scheduler or CI/CD.

---

## 6. Local Diagnostics & Logs

* **App Logs:** `%LocalAppData%\ZiloreConnect\logs\` (or `.\PortableData\logs\` in Portable Mode). Open the live log viewer with **`Ctrl+Shift+L`**.
* **Self-Check & Sanitized Diagnostic ZIP:** open **About** → click **Self-Check** or **Diagnostics (.zip)** — passwords, private keys, and tokens are automatically redacted.
* **Keyboard Shortcuts:** `docs\KEYBOARD_SHORTCUTS_EN.md` (or press **`Shift+F1`** inside the app).

---

## 7. `.zpkg` Module Packaging & Self-Hosted `Zilore Team Vault Server` (v0.1.0)

### 7.1 Building & Signing All 15 Official SDK v4.1 Modules
```powershell
# Full build, Authenticode-sign, recompute SHA-256, and generate plugins-catalog.json for all 15 modules:
.\Tools\Build-AllPlugins.ps1 -InstallLocal -Sign

# Fast repack of all 15 modules without rebuilding the solution (after LocalGa / Release build):
.\Tools\Build-AllPlugins.ps1 -InstallLocal -Sign -NoBuild

# Selective build of one or more modules (e.g., CLO, Proxmox, or MikroTik):
.\Tools\Build-CloPlugin.ps1 -InstallLocal -Sign
.\Tools\Build-AllPlugins.ps1 -Only Clo,Proxmox -InstallLocal -Sign
.\Tools\Build-Plugin.ps1 -PluginName Proxmox -InstallLocal -Sign

# Sandbox contract verification of all 15 plugins:
.\Tools\Test-PluginsLive.ps1
```
Plugin `allowedEgressHosts` (exact hosts, `*.domain.tld` wildcards, and `$PRIVATE_LAN`) are cryptographically bound to the ECDSA P-256 manifest signature and strictly intersected at runtime. The Marketplace downloader enforces safe bounded redirects (blocks HTTPS-to-HTTP downgrades, public-to-private SSRF redirects, and strips `Authorization` across hosts).

### 7.2 Deploying `ZiloreTeamVault.Server` (Zero-Knowledge E2EE + SSO + RBAC)
```powershell
Set-Location .\ZiloreTeamVault.Server
docker compose up -d --build
```
* **Security Controls:** ECDH P-256 + HKDF-SHA256 + AES-256-GCM Zero-Knowledge E2EE, OIDC JWT (`ES256`/`RS256`/`HS256`) + fail-closed signed SAML2, per-IP auth rate limiting (`30 req/min`, HTTP 429), strict RBAC on `/api/v1/audit`, `/api/v1/recordings`, and `/api/v1/approvals`, Blind Connect enforcement, and atomic `WriteThrough` 64 KB NVMe persistence.

### 7.3 SSD / NVMe & I/O Performance Tuning
* All streaming paths (`SftpTransferEngineService`, `HighThroughputFileCopyEngine`, `SecurityPathHelper`, `PluginHostService`, `ZiloreCryptoVaultService`) use `64 KB – 4 MB` `SequentialScan` buffers, `ArrayPool<byte>.Shared`, and NTFS `PreallocationSize` to maximize NVMe throughput and minimize write amplification.
