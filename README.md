<div align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/icons/icon-192.png" alt="Zilore Connect" width="84" height="84">
  </a>
  <h1>Zilore Connect</h1>
  <p><strong>Единая нативная рабочая станция SSH, SFTP, NetOps и DevOps для Windows 10 / 11</strong></p>

  <p>
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><img src="assets/badges/version-1.0.0.svg" alt="Release v1.0.0"></a>
    <img src="assets/badges/platform-win10-11.svg" alt="Windows 10 / 11 x64">
    <img src="assets/badges/native-win11.svg" alt="Native GPU Engine">
    <img src="assets/badges/pqc-ssh.svg" alt="Post-Quantum SSH">
    <img src="assets/badges/plugins-15.svg" alt="15 Modules">
  </p>

  <p>
    <a href="https://connect.zilore.app"><strong>Официальный сайт (connect.zilore.app)</strong></a> ·
    <a href="https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest"><strong>Скачать v1.0.0</strong></a> ·
    <a href="https://connect.zilore.app/docs.html">Документация</a> ·
    <a href="https://connect.zilore.app/security.html">Безопасность</a> ·
    <a href="https://connect.zilore.app/changelog.html">История релизов</a> ·
    <a href="README_EN.md">English Version</a>
  </p>
</div>

<p align="center">
  <a href="https://connect.zilore.app">
    <img src="assets/screenshots/01-main-explorer.webp" alt="Zilore Connect v1.0.0 — главное окно: двухпанельный проводник и SFTP" width="960">
  </a>
</p>

---

## Создано для людей и системных администраторов

**Zilore Connect** разрабатывается в первую очередь ради удобства в ежедневной работе с серверами — без навязанных подписок, лишних кликов и тяжести Electron.

Обычно для администрирования Linux-серверов приходится держать открытыми сразу три-четыре разные утилиты: терминал, SFTP-клиент, редактор конфигов и мониторинг. Zilore Connect объединяет всё это в одном быстром нативном приложении для Windows 10/11: с мгновенным запуском, работой в закрытых сетях без интернета и полным отсутствием телеметрии.

---

## Ключевые возможности

| Модуль | Что умеет |
| :--- | :--- |
| **Нативный GPU-терминал** | DirectWrite без нагрузки WebView2, корректная работа `htop` / `vim` / `tmux`, выносное окно с закреплением (`Pin`), локальный ConPTY, предиктивный ввод при высоком пинге и быстрый реконнект при смене сети. |
| **Двухпанельный SFTP** | Единая адресная строка `Ctrl+L`, сравнение папок, групповое переименование, дозакачка обрывов и автоподстройка потоков под **NVMe / SSD / HDD**. |
| **Монитор сервера** | Живые графики CPU, RAM, дисков и сети, точный ICMP-пинг, управление процессами, **Docker / Podman**, **systemd**, **Cron** и **UFW**. |
| **Центр безопасности Linux** | Аудит конфигурации по 100-балльной шкале, предпросмотр команд (`Dry-Run`), исправления в 1 клик, отчёты HTML и SARIF. |
| **Редактор, архиватор, HashTab** | Многовкладочный редактор конфигов прямо по SFTP, архиватор (ZIP64, AES-256, 7z, tar.zst) и проверка хешей по 8 алгоритмам за один проход. |
| **15 готовых модулей** | Изолированные модули для Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, CLO, MikroTik, Keenetic, Hyper-V, vSphere, Citrix, AWS SSM, Azure Bastion, CyberArk и `Zilore TeamVault`. |

---

## Скриншоты интерфейса

<table>
  <tr>
    <td width="50%">
      <a href="assets/screenshots/02-security-center.webp"><img src="assets/screenshots/02-security-center.webp" alt="Центр безопасности и аудита Linux"></a><br>
      <sub><strong>Центр безопасности Linux:</strong> 20 модулей, Dry-Run, поиск и аудит</sub>
    </td>
    <td width="50%">
      <a href="assets/screenshots/03-enterprise-plugins.webp"><img src="assets/screenshots/03-enterprise-plugins.webp" alt="Enterprise Hub — 15 модулей SDK v4.1"></a><br>
      <sub><strong>Enterprise Hub:</strong> 15 готовых модулей в изолированной песочнице с проверкой подписи</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="assets/screenshots/06-server-backup.webp"><img src="assets/screenshots/06-server-backup.webp" alt="Центр резервного копирования серверов"></a><br>
      <sub><strong>Резервное копирование серверов:</strong> Web Stack, Docker, Restic/Borg, GFS 3-2-1</sub>
    </td>
    <td width="50%">
      <a href="assets/screenshots/08-settings-themes.webp"><img src="assets/screenshots/08-settings-themes.webp" alt="Настройки и 4 темы Windows 11 Fluent 2"></a><br>
      <sub><strong>Центр настроек:</strong> 4 темы (Авто ОС, Светлая, Тёмная, OLED) и Fluent 2</sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>Показать ещё 5 скриншотов (Редактор, Облачный мост, DNS/Anti-DPI, Диагностика, Ctrl+K)</strong></summary>
  <br>
  <table>
    <tr>
      <td width="50%">
        <a href="assets/screenshots/04-live-editor.webp"><img src="assets/screenshots/04-live-editor.webp" alt="Встроенный текстовый редактор"></a><br>
        <sub><strong>Встроенный редактор:</strong> вкладки, .bak-бэкапы и закрепление поверх окон</sub>
      </td>
      <td width="50%">
        <a href="assets/screenshots/05-cloud-bridge.webp"><img src="assets/screenshots/05-cloud-bridge.webp" alt="Облачный мост Cloud ⇄ Server Bridge"></a><br>
        <sub><strong>Облачный мост:</strong> S3/MinIO, Nextcloud, Google Drive, Яндекс Диск, WebDAV</sub>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <a href="assets/screenshots/07-network-diagnostics.webp"><img src="assets/screenshots/07-network-diagnostics.webp" alt="DNS и сетевая диагностика"></a><br>
        <sub><strong>Сетевая диагностика:</strong> DoH, SPF/DKIM/DMARC, TCP, Traceroute, MTR, iPerf3</sub>
      </td>
      <td width="50%">
        <a href="assets/screenshots/09-dns-antidpi.webp"><img src="assets/screenshots/09-dns-antidpi.webp" alt="Шифрованный DNS и Anti-DPI"></a><br>
        <sub><strong>Шифрованный DNS и Anti-DPI:</strong> DoH/DoT/DoQ, TLS 1.3 и SSH-over-TLS (443)</sub>
      </td>
    </tr>
    <tr>
      <td colspan="2" align="center">
        <a href="assets/screenshots/10-command-palette.webp"><img src="assets/screenshots/10-command-palette.webp" alt="Командная палитра Ctrl+K" width="540"></a><br>
        <sub><strong>Командная палитра (Ctrl+K):</strong> мгновенный поиск по серверам, сниппетам и инструментам</sub>
      </td>
    </tr>
  </table>
</details>

---

## Безопасность

* **Постквантовый гибридный SSH (`PQC`):** приоритет `mlkem768x25519-sha256` и `sntrup761x25519-sha512` с индикатором `PQC` в статусной строке и строгой проверкой отпечатков хостов (TOFU).
* **Локальное шифрование и бэкап серверов:** Windows DPAPI v2 на диске + экспорт и восстановление всех профилей (адреса, логины, пароли, ключи) в один файл `.zilorevault` (`AES-256-GCM`, `PBKDF2 210 000`) и поддержка KeePass KDBX4.
* **Изолированная защита расширений:** подключаемые модули запускаются в отдельной песочнице с ограниченными правами, контролем ресурсов и проверкой подписи.
* **Ноль телеметрии:** все данные и логи остаются только на вашем ПК. Подробнее — в [SECURITY.md](SECURITY.md) и [PRIVACY.md](PRIVACY.md).

---

## Скачивание и проверка целостности

Требования: **Windows 10 (1809+) или Windows 11 (x64)**. Все компоненты `.NET 10` уже включены в дистрибутив.

| Вариант | Описание | Загрузка |
| :--- | :--- | :--- |
| **Setup EXE** *(рекомендуется)* | Стандартная установка, ярлыки, резервное сохранение настроек при обновлении | [Скачать последнюю версию](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |
| **Portable ZIP** | Работа без установки и записей в реестр — удобно для флешки | [Скачать Portable ZIP](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |
| **Enterprise MSI + GPO + CLI** | Корпоративное развёртывание, шаблоны ADMX/ADML, 15 модулей `.zpkg` и `zilore-cli` | [Все артефакты релиза](https://github.com/Zilore-Anatoliy/Zilore-Connect/releases/latest) |

Проверка контрольной суммы `SHA-256` в PowerShell (сверьте с `SHA256SUMS.txt` на странице релиза):

```powershell
Get-FileHash .\ZiloreConnect_Setup_v1.0.0_win-x64.exe -Algorithm SHA256
```

---

## Документация и поддержка

* **Руководство пользователя:** [Русский (`docs/USER_GUIDE_RU.md`)](docs/USER_GUIDE_RU.md) · [English (`docs/USER_GUIDE_EN.md`)](docs/USER_GUIDE_EN.md)
* **Руководство администратора (GPO / MSI / TeamVault):** [Русский (`docs/ADMIN_GUIDE_RU.md`)](docs/ADMIN_GUIDE_RU.md) · [English (`docs/ADMIN_GUIDE_EN.md`)](docs/ADMIN_GUIDE_EN.md)
* **Горячие клавиши:** [Русский (`docs/KEYBOARD_SHORTCUTS_RU.md`)](docs/KEYBOARD_SHORTCUTS_RU.md) · [English (`docs/KEYBOARD_SHORTCUTS_EN.md`)](docs/KEYBOARD_SHORTCUTS_EN.md)
* **Лицензия и юридические документы:** [Лицензионное соглашение (RU)](legal/License_RU.txt) · [EULA (EN)](legal/License_EN.txt) · [Сторонние компоненты](legal/THIRD-PARTY-NOTICES.txt)
* **Корпоративный портал:** [connect.zilore.app](https://connect.zilore.app) · [Документация](https://connect.zilore.app/docs.html) · [Центр безопасности](https://connect.zilore.app/security.html) · [Приватность](https://connect.zilore.app/privacy.html)
* **Обратная связь и баг-репорты:** [GitHub Issues](https://github.com/Zilore-Anatoliy/Zilore-Connect/issues) · `support@zilore.app`
