# Zilore Connect — Расширенное руководство по настройке, автоматизации и безопасности программы

Данный документ описывает расширенные возможности **самой программы Zilore Connect**: тихую установку и удаление на ПК Windows, корпоративные политики (GPO/MSI), встроенный центр аудита серверов Linux, автоматизацию через `zilore-cli`, безопасность хранилища и диагностику по локальным логам.

---

## 1. Установка, обновление и чистое удаление программы

### 1.1 Установка через `ZiloreConnect_Setup.exe` (Per-User / Portable)
```powershell
# Тихая установка для текущего пользователя без прав администратора
ZiloreConnect_Setup.exe /VERYSILENT /NORESTART /SUPPRESSMSGBOXES

# Портативное развёртывание в указанный каталог
ZiloreConnect_Setup.exe /VERYSILENT /PORTABLE=1 /DIR="D:\Tools\ZiloreConnect"

# Тихое удаление с созданием ZIP-бэкапа профилей и полной очисткой кэшей
unins000.exe /VERYSILENT /BACKUP="D:\Backups\zilore_profiles.zip" /PURGE=1 /DEEPCLEAN=1
```

### 1.2 Корпоративный пакет MSI v2.0 (Intune / SCCM / GPO)
```powershell
# Тихая установка Per-Machine в Program Files\ZiloreConnect
msiexec /i "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart ALLUSERS=1

# Установка вместе с шаблонами Group Policy (ADMX/ADML)
msiexec /i "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart ALLUSERS=1 ADDLOCAL=ProductFeature,GpoTemplatesFeature

# Тихое удаление
msiexec /x "ZiloreConnect_v0.1.0_Enterprise_x64.msi" /qn /norestart
```

---

## 2. Системные требования программы

* **ОС:** Windows 10 (сборка `17763` / 1809 и выше) или Windows 11 (`x64`).
* **.NET 10 Desktop Runtime:** встроен внутри `ZiloreConnect.exe` (дополнительная установка не требуется).
* **Visual C++ 2015–2022 Redistributable (x64):** используется нативным модулем защиты `ZiloreConnect.NativeGuard.dll` (инсталлятор проверяет наличие библиотек автоматически).
* **Microsoft Edge WebView2 Runtime:** используется встроенным терминалом HyperTTY и HTML5 VNC.

---

## 3. Групповые политики (GPO ADMX / ADML)

Шаблоны `Installer\GPO\ZiloreConnect.admx` (`ru-RU` и `en-US`) управляют поведением программы через ветку реестра `HKLM\SOFTWARE\Policies\Zilore\ZiloreConnect` (либо локальный файл `policy.json` рядом с `ZiloreConnect.exe`):

| Параметр политики | Назначение |
| :--- | :--- |
| `EnterpriseLicenseKey` | Централизованная активация корпоративной лицензии без ручного ввода |
| `AcceptEulaForOrganization` | Автоматическое принятие EULA от имени организации при первом запуске |
| `EnforceSignedPluginsOnly` | Разрешение загрузки только подписанных Authenticode плагинов SDK |
| `DisableConfigExport` | Запрет экспорта профилей и конфигурации пользователями |
| `DisallowCustomBackupHooks` | Запрет произвольных pre/post-скриптов в заданиях бэкапа |
| `LockedOtaManifestUrl` | Привязка проверки обновлений к указанному HTTPS-источнику |
| `BlockUnencryptedTelnet` | Полный запрет нешифрованных подключений Telnet (RFC 854) и Raw TCP в NetOps-консоли |

Просмотреть активную политику и сохранить шаблон `policy.json` можно в **Настройки → 6. Расширенные и Политики**.

---

## 4. Встроенная безопасность и защита данных в программе

* **Шифрование хранилищ DPAPI v2 (`ZDP2`):** все 5 хранилищ секретов (SSH-профили, облачные аккаунты, избранные БД, профили VNC, состояние лицензии) защищены Windows DPAPI с аппаратной доменной энтропией `BuildNativeGuard v2.0` и автоматическим затиранием памяти (`ZeroMemory`).
* **BuildNativeGuard v2.0 (`ZiloreConnect.NativeGuard.dll`):** скомпилирован в чистый машинный код NativeAOT x64 (`ASLR`, `HighEntropyVA`, `DEP`, `CET`), защищает процесс от чтения памяти (`Process DACL Shield`), проверяет целостность `.text`-секции и отлавливает хуки Win32 API без нагрузки на FPS.
* **Блокировка программы и 2FA (TOTP):** настраивается в **Настройки → 3. Безопасность и Vault** вместе с защитой окон от скриншотов (`SetWindowDisplayAffinity`).
* **Защищённый DNS (DoH / DoT / DoQ) и TLS 1.3:** включаются в **Настройки → 4. DNS и TLS** с проверкой через встроенную кнопку **«Проверить TLS 1.3 и DNS»**.
* **Безопасность файлов и ссылок:** блокировка символических ссылок (`ReparsePoint`) при удалении и импорте, подтверждение запуска исполняемых файлов и незашифрованных локальных `http://` адресов.

---

## 5. Центр безопасности Linux, Мульти-скрипты и `zilore-cli`

* **Центр безопасности Linux (`Ctrl+Shift+S`):** выполняет `118+` проверок безопасности подключённого Linux-сервера (SSH-конфигурация, права файлов, ядро sysctl, Firewall/UFW, Fail2Ban, Docker, CVE/FIM) с экспортом отчётов в HTML и **SARIF 2.1.0**.
* **Мульти-скрипты (`Ctrl+Shift+R`) и Playbook Studio:** массовый запуск диагностических или обслуживающих команд на выбранной группе серверов с журналом результатов по каждому узлу.
* **Автоматизация через `zilore-cli`:** автономная консольная утилита для запуска бэкапов, проверки сейфов (`.zilorevault` / `.kdbx`), расчёта хэшей и генерации отчётов из планировщика Windows или CI/CD.

---

## 6. Диагностика и журналы работы программы

* **Логи приложения:** хранятся в `%LocalAppData%\ZiloreConnect\logs\` (в Portable-режиме — `.\PortableData\logs\`), открыть просмотрщик можно клавишами **`Ctrl+Shift+L`**.
* **Самодиагностика и экспорт отчёта:** откройте **О программе** → нажмите **«Самодиагностика»** или **«Диагностика (.zip)»** — программа сформирует архив с автоматическим удалением всех паролей, ключей и токенов.
* **Справочник всех горячих клавиш:** `docs\KEYBOARD_SHORTCUTS_RU.md` (или **`Shift+F1`** в программе).

---

## 7. Сборка модулей `.zpkg` и корпоративный `Zilore Team Vault Server` (v0.1.0)

### 7.1 Пакетная сборка и подпись 15 официальных модулей SDK v4.1
```powershell
# Полная сборка, Authenticode-подпись, пересчёт SHA-256 и генерация plugins-catalog.json для всех 15 модулей:
.\Tools\Build-AllPlugins.ps1 -InstallLocal -Sign

# Быстрая перепаковка 15 модулей без перекомпиляции решения (после LocalGa / Release-сборки):
.\Tools\Build-AllPlugins.ps1 -InstallLocal -Sign -NoBuild

# Выборочная сборка одного или нескольких модулей (например, CLO, Proxmox или MikroTik):
.\Tools\Build-CloPlugin.ps1 -InstallLocal -Sign
.\Tools\Build-AllPlugins.ps1 -Only Clo,Proxmox -InstallLocal -Sign
.\Tools\Build-Plugin.ps1 -PluginName Proxmox -InstallLocal -Sign

# Контрактная проверка всех 15 плагинов (Sandbox):
.\Tools\Test-PluginsLive.ps1
```
Все исходящие домены плагина (`allowedEgressHosts`, включая шаблоны `*.domain.tld` и `$PRIVATE_LAN`) криптографически привязаны к подписи манифеста ECDSA P-256 и жёстко пересекаются хостом в рантайме. Загрузчик каталога `.zpkg` блокирует понижение `HTTPS → HTTP`, SSRF-редиректы на приватные адреса и утечку заголовка `Authorization` при кросс-доменных редиректах.

### 7.2 Развёртывание автономного `ZiloreTeamVault.Server` (Zero-Knowledge E2EE + SSO + RBAC)
```powershell
Set-Location .\ZiloreTeamVault.Server
docker compose up -d --build
```
* **Переменные окружения:** `ZILORE_VAULT_LISTEN`, `ZILORE_VAULT_DATA`, `ZILORE_VAULT_ADMIN_TOKEN`, `ZILORE_OIDC_ISSUER`, `ZILORE_OIDC_AUDIENCE`, `ZILORE_OIDC_HMAC_SECRET` (или публичный ключ ES256/RS256), `ZILORE_SAML_ISSUER` + ключ верификации подписи (без ключа SAML2 закрыт по принципу fail-closed).
* **Контроль доступа и аудит:** 5 ролей RBAC (`Owner`, `VaultAdmin`, `Operator`, `ReadOnly`, `Auditor`), ограничение частоты попыток входа (`30 req/min` на IP, HTTP 429), доступ к `/api/v1/audit` и `/api/v1/recordings` только для ролей с правом аудита, атомарная запись БД и `.cast` с `WriteThrough` и буфером `64 КБ`.

### 7.3 Оптимизация SSD / NVMe и дискового I/O
* Потоковые операции (`SftpTransferEngineService`, `HighThroughputFileCopyEngine`, `SecurityPathHelper`, `PluginHostService`, `ZiloreCryptoVaultService`) используют выровненные буферы `64 КБ – 4 МБ`, флаг `FileOptions.SequentialScan`, пул `ArrayPool<byte>.Shared` и предвыделение пространства NTFS (`PreallocationSize`) для минимизации фрагментации и write amplification на NVMe.
* Для максимальной скорости крипто-проверок и SFTP на NVMe рекомендуется держать `MaxConcurrentSftpTransfers = 3..4` и хранить локальные временные папки на том же томе NTFS, что и целевой каталог (мгновенное атомарное переименование `File.Move` без копирования байт).
