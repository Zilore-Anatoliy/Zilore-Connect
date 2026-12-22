# Security Policy — Zilore Connect

## Supported Versions

| Version | Status | Security Updates |
| :--- | :--- | :--- |
| `1.0.x` (Commercial GA) | Supported | Active (P0/P1 priority patches) |
| `< 1.0.0` (Pre-release) | Unsupported | Upgrade to `1.0.0+` |

## Security Architecture Highlights

- **Post-Quantum Hybrid SSH (`mlkem768x25519-sha256`):** Prioritizes NIST/OpenSSH hybrid post-quantum key exchange (`mlkem768x25519-sha256`, `sntrup761x25519-sha512`) ahead of classical `curve25519-sha256` with graceful fallback and strict fail-closed host key verification (TOFU).
- **Vault & Credential Encryption:** Local Windows DPAPI v2 (`ZDP2`) backed by NativeAOT `NativeGuard` entropy and encrypted `.zilorevault` backups (`AES-256-GCM`, `PBKDF2-SHA256` 210,000 iterations) with deterministic `CryptographicOperations.ZeroMemory` buffer wiping.
- **Isolated Plugin Sandbox (SDK v4.1):** Out-of-process `PluginWorker` with Windows Job Objects (CPU/RAM quotas), Low Integrity Level (`Low-IL`), unified `CreateDefaultPolicy()` (preventing in-process downgrade), publisher SHA-256 certificate pinning, and SSRF egress allowlists.
- **Archiver & Explorer Safety:** Pre-flight blocking of Zip-Slip, Zip-Bomb, Symlink/ReparsePoint traversal, and NTFS Alternate Data Streams (`::$DATA`).
- **Verifiable Releases & OTA Pinning:** Every release includes `SHA256SUMS.txt` and CycloneDX SBOM; OTA updater verifies SHA-256 checksums, certificate pins, and PE version anti-downgrade before launching updates.
- **Zero-Vulnerability Web Portal (`connect.zilore.app`):** Static GitHub Pages hosting with zero third-party network calls (`default-src 'none'`, `connect-src 'self'`, `img-src 'self'`, `script-src 'self'`), SHA-384 Subresource Integrity (SRI) on all local CSS/JS assets, local `release-info.json` metadata synced via GitHub Actions, and zero DOM-XSS sinks.

## Reporting a Vulnerability

Please report security issues privately to **support@zilore.app** with `[SECURITY]` in the subject line.

- Initial acknowledgment: within **48 hours**.
- Official `security.txt`: https://connect.zilore.app/.well-known/security.txt
- Please include reproduction steps, affected version, and impact assessment. Do not disclose publicly before coordinated remediation.
