'use strict';
(function () {
  var REPO_OWNER = 'Zilore-Anatoliy';
  var REPO_NAME = 'Zilore-Connect';
  var ALLOWED_RELEASE_PREFIX = 'https://github.com/' + REPO_OWNER + '/' + REPO_NAME + '/releases/';
  var API_LATEST_URL = 'https://api.github.com/repos/' + REPO_OWNER + '/' + REPO_NAME + '/releases/latest';
  var RELEASE_CACHE_KEY = 'zc_release_cache_v1';
  var RELEASE_CACHE_TTL_MS = 15 * 60 * 1000;
  var VERSION_REGEX = /^[vV]?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
  var FILENAME_REGEX = /^[A-Za-z0-9._-]+$/;

  var I18N = {
    ru: {
      'meta.home.title': 'Zilore Connect — Нативная рабочая станция SSH, SFTP и DevOps для Windows',
      'meta.home.desc': 'Быстрый нативный клиент SSH, двухпанельный SFTP, мониторинг Linux, аудит безопасности, встроенный редактор и 15 изолированных модулей для Windows 10/11.',
      'meta.privacy.title': 'Приватность и безопасность — Zilore Connect',
      'meta.privacy.desc': 'Политика приватности сайта connect.zilore.app и приложения Zilore Connect: ноль телеметрии, ноль трекеров, локальное шифрование.',
      'meta.notfound.title': '404 — Страница не найдена · Zilore Connect',
      'meta.notfound.desc': 'Запрошенная страница на connect.zilore.app не найдена.',

      'skip': 'Перейти к основному содержанию',
      'nav.features': 'Возможности',
      'nav.security': 'Безопасность',
      'nav.download': 'Скачать',
      'nav.faq': 'Вопросы',
      'nav.cta': 'Скачать',
      'nav.home': 'На главную',
      'nav.back': '← На главную',

      'hero.eyebrow': 'Windows 10 / 11 x64 · .NET 10 · Постквантовый SSH',
      'hero.title': 'Единая рабочая станция SSH, SFTP и DevOps',
      'hero.lead': 'Быстрый нативный инструмент для администрирования серверов без тяжести Electron. Терминал, двухпанельный SFTP, живой мониторинг, аудит Linux и встроенный редактор — в одном чистом окне.',
      'hero.download': 'Скачать Zilore Connect',
      'hero.github': 'Открыть на GitHub',
      'hero.fact1': 'Нативный GPU-рендеринг',
      'hero.fact2': 'Ноль телеметрии',
      'hero.fact3': 'Русский и английский интерфейс',

      'tab.terminal': 'Проводник и SFTP',
      'tab.security': 'Безопасность',
      'tab.editor': 'Редактор',
      'nav.screenshots': 'Скриншоты',
      'hero.status': 'Нативный интерфейс · 10 живых скриншотов',
      'tab.plugins': 'Плагины SDK v4.1',
      'gal.kicker': 'Живой интерфейс',
      'gal.title': 'Скриншоты реальной программы v1.0.0',
      'gal.desc': 'Нажмите на любой экран, чтобы открыть его в полном разрешении. Поддерживаются стрелки клавиатуры и пульт Smart TV.',
      'gal.zoom': 'Увеличить',
      'g1.title': 'Двухпанельный проводник и SFTP',
      'g1.desc': 'Локальный диск Windows и удалённый SFTP-сервер в одном окне с адресной строкой Ctrl+L и телеметрией.',
      'g2.title': 'Центр безопасности и аудита Linux',
      'g2.desc': '20 модулей, 100-балльный индекс безопасности, полноширинный поиск, предпросмотр Dry-Run и исправления в 1 клик.',
      'g3.title': 'Enterprise Hub: 15 модулей SDK v4.1',
      'g3.desc': 'Изолированный запуск плагинов в отдельном процессе (Out-of-Process Low-IL) с квотами RAM/CPU и проверкой подписи.',
      'g4.title': 'Встроенный текстовый редактор',
      'g4.desc': 'Многовкладочный редактор конфигов с бэкапом .bak, подсветкой синтаксиса, кодировками и закреплением поверх окон.',
      'g5.title': 'Облачный мост (Cloud ⇄ Server Bridge)',
      'g5.desc': 'Прямая передача данных между S3 / MinIO, Nextcloud, Google Drive, Яндекс Диском, WebDAV и сервером без диска.',
      'g6.title': 'Центр резервного копирования серверов',
      'g6.desc': 'Снимки Linux VPS/VDS (Web Stack, базы данных, Docker) в tar.zst с расписанием, Restic/Borg и схемой GFS 3-2-1.',
      'g7.title': 'DNS (DoH) и сетевая диагностика',
      'g7.desc': 'Проверка DNS, SPF/DKIM/DMARC, открытых портов TCP, Traceroute, MTR, замеры скорости iPerf3 и инспектор сокетов.',
      'g8.title': 'Настройки и 4 темы Windows 11 Fluent 2',
      'g8.desc': 'Авто ОС, Светлая, Тёмная и OLED-темы, масштаб UI 90–125%, живой предпросмотр шрифтов и гибкая настройка модулей.',
      'g9.title': 'Шифрованный DNS (DoH/DoT/DoQ) и Anti-DPI',
      'g9.desc': 'Защищённый резолвинг DoH/DoT/DoQ, политика TLS 1.3, фрагментация ClientHello и туннелирование SSH-over-TLS (443).',
      'g10.title': 'Командная палитра (Ctrl+K)',
      'g10.desc': 'Мгновенный поиск по серверам, сниппетам и 72 встроенным инструментам прямо с клавиатуры без лишних кликов.',
      'aria.lb.prev': 'Предыдущий скриншот',
      'aria.lb.next': 'Следующий скриншот',
      'aria.lb.close': 'Закрыть просмотр',

      'features.kicker': 'Что внутри',
      'features.title': 'Всё нужное для серверов — без перегруза и лишних окон',
      'features.desc': 'Zilore Connect заменяет связку из терминала, SFTP-клиента, редактора конфигов и утилит мониторинга одним быстрым приложением на .NET 10.',

      'f1.title': 'Нативный GPU-терминал',
      'f1.desc': 'Прямой рендеринг DirectWrite без WebView2-нагрузки. Корректная работа htop, vim и tmux, выносное окно, локальный ConPTY и мгновенный предиктивный ввод при высоком пинге.',
      'f2.title': 'Двухпанельный SFTP',
      'f2.desc': 'Единая адресная строка Ctrl+L, сравнение папок, пакетное переименование, дозакачка обрывов и автоподстройка потоков под NVMe, SSD и HDD без тормозов диска.',
      'f3.title': 'Монитор, Docker, Cron и UFW',
      'f3.desc': 'Живые графики CPU, RAM, дисков и сети, просмотр процессов, управление контейнерами Docker/Podman, службами systemd, задачами Cron и правилами файрвола UFW.',
      'f4.title': 'Центр безопасности Linux',
      'f4.desc': 'Автоматический аудит конфигурации сервера с оценкой по 100-балльной шкале, режимом предпросмотра (Dry-Run), исправлением замечаний в 1 клик и экспортом в HTML / SARIF.',
      'f5.title': 'Редактор, архиватор и HashTab',
      'f5.desc': 'Многовкладочный редактор конфигов прямо по SFTP, встроенный архиватор (ZIP64, AES-256, 7z, tar.zst) и быстрая проверка контрольных сумм по 8 алгоритмам за один проход.',
      'f6.title': '15 модулей SDK v4.1 и TeamVault',
      'f6.desc': 'Подключаемые плагины для Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, MikroTik, Keenetic, Hyper-V, AWS SSM и корпоративного хранилища Zilore TeamVault.',

      'm1': 'автотестов с 0 предупреждений',
      'm2': 'подписанных модулей SDK v4.1',
      'm3': 'лишней памяти браузера в терминале',
      'm4': 'Dark, Light, OLED и High Contrast',
      'm3.val': '0 МБ',
      'm4.val': '4 темы',

      'sec.kicker': 'Безопасность без компромиссов',
      'sec.title': 'Спроектировано для продакшн-инфраструктуры',
      'sec.desc': 'Все пароли, ключи и профили хранятся локально на вашем компьютере. Программа не требует регистрации и не отправляет телеметрию.',
      's1.title': 'Постквантовый гибридный SSH (PQC)',
      's1.desc': 'При подключении к современным OpenSSH-серверам автоматически используется гибридный обмен ключами mlkem768x25519-sha256 с индикатором PQC в строке статуса и строгой проверкой отпечатков хоста (TOFU).',
      's2.title': 'Зашифрованный Vault и бэкап серверов',
      's2.desc': 'Локальная защита через Windows DPAPI + экспорт и восстановление всех серверов с паролями и ключами в один файл .zilorevault (AES-256-GCM, PBKDF2 210 000 итераций), плюс совместимость с KeePass KDBX4.',
      's3.title': 'Изолированная песочница плагинов',
      's3.desc': 'Внешние модули запускаются в отдельном процессе PluginWorker с пониженными правами (Low-IL), лимитами памяти/CPU через JobObject, проверкой подписи и SHA-256 отпечатка издателя.',
      's4.title': 'Прозрачность релизов и SBOM',
      's4.desc': 'Каждый выпуск сопровождается файлом контрольных сумм SHA256SUMS.txt, спецификацией компонентов SBOM (CycloneDX) и автоматическим контролем целостности перед установкой обновлений.',

      'dl.kicker': 'Загрузка и проверка',
      'dl.title.prefix': 'Скачать Zilore Connect ',
      'dl.desc': 'Требуется Windows 10 (1809+) или Windows 11 (64-bit). Все компоненты .NET 10 уже включены в дистрибутив — ничего докачивать не нужно.',
      'dl.rec': 'Рекомендуется',
      'dl.setup.title': 'Установщик Windows (Setup EXE)',
      'dl.setup.desc': 'Полная установка для одного пользователя или всей системы с ярлыками, резервным сохранением настроек при обновлении и чистым удалением.',
      'dl.setup.btn': 'Скачать Setup.exe',
      'dl.port.badge': 'Без установки',
      'dl.port.title': 'Портативная версия (Portable ZIP)',
      'dl.port.desc': 'Распакуйте в любую папку или на флешку — все настройки и профили хранятся рядом с программой, без записей в реестр Windows.',
      'dl.port.btn': 'Скачать Portable ZIP',
      'dl.ent.badge': 'Enterprise / GPO',
      'dl.ent.title': 'MSI, плагины и CLI',
      'dl.ent.desc': 'Корпоративный пакет MSI с шаблонами групповых политик ADMX/ADML, 15 подписанных модулей .zpkg и консольная утилита zilore-cli.',
      'dl.ent.btn': 'Все файлы релиза',

      'verify.title': 'Проверка контрольной суммы SHA-256 (PowerShell)',
      'verify.date.default': 'Релиз: GitHub Releases',
      'verify.date.prefix': 'Опубликован: ',
      'verify.copy': 'Копировать',
      'verify.copied': 'Скопировано',
      'verify.sums': 'Сверить с SHA256SUMS.txt на GitHub',
      'verify.notes': 'Список изменений v1.0.0',
      'verify.docs': 'Документация (RU / EN)',

      'faq.kicker': 'Частые вопросы',
      'faq.title': 'Коротко о главном',
      'q1.q': 'Чем Zilore Connect отличается от PuTTY, WinSCP и Electron-клиентов?',
      'q1.a': 'Вам не нужно держать открытыми три разные программы и тратить сотни мегабайт RAM на встроенный браузер. Zilore Connect объединяет быстрый нативный терминал, двухпанельный SFTP, редактор, архиватор и мониторинг Linux в едином интерфейсе Windows 11.',
      'q2.q': 'Почему Windows SmartScreen может показать предупреждение при первом запуске?',
      'q2.a': 'SmartScreen оценивает репутацию новых дистрибутивов по статистике скачиваний до накопления истории или покупки EV-сертификата. Перед запуском всегда сверяйте SHA-256 файла с официальным релизом на GitHub.',
      'q3.q': 'Можно ли перенести все серверы, пароли и ключи на другой ПК?',
      'q3.a': 'Да. В разделе «Настройки → Серверы» или по правому клику на списке серверов нажмите «Бэкап всех серверов (.zilorevault)» — программа создаст один зашифрованный файл AES-256-GCM с вашим мастер-паролем, который восстанавливается в один клик на новой системе.',
      'q4.q': 'Работает ли программа в закрытых сетях без доступа в интернет?',
      'q4.a': 'Полностью. Zilore Connect не требует облачного аккаунта, работает полностью офлайн, поддерживает собственный сервер командных секретов ZiloreTeamVault.Server и управление через групповые политики GPO.',
      'q5.q': 'Куда сообщать об ошибках или предложить новую функцию?',
      'q5.a': 'Откройте задачу в GitHub Issues или напишите на support@zilore.app. В самой программе есть встроенный экспорт очищенного диагностического отчёта без паролей и личных IP-адресов.',

      'footer.releases': 'Релизы',
      'footer.privacy': 'Приватность',
      'footer.home': 'Главная',

      'privacy.h1': 'Приватность и безопасность',
      'privacy.lead': 'Коротко и без юридической воды: как обращаются с данными сайт connect.zilore.app и настольное приложение Zilore Connect.',
      'privacy.h2.1': '1. Сайт connect.zilore.app',
      'privacy.s1.1': 'Без трекеров и рекламы: на сайте нет Google Analytics, Яндекс.Метрики, рекламных пикселей и сторонних шрифтов.',
      'privacy.s1.2': 'Без файлов cookie: сайт не устанавливает отслеживающие cookie. Выбранная тема и язык хранятся только локально в вашем браузере.',
      'privacy.s1.3': 'Хостинг: статические файлы обслуживаются через GitHub Pages по защищённому соединению HTTPS. Единственный опциональный сетевой запрос — получение номера последнего релиза из официального GitHub API.',
      'privacy.h2.2': '2. Приложение Zilore Connect',
      'privacy.s2.1': 'Локальное хранение: все профили серверов, пароли и приватные ключи остаются исключительно на вашем устройстве и защищены Windows DPAPI (либо вашим мастер-паролем в контейнере .zilorevault на базе AES-256-GCM).',
      'privacy.s2.2': 'Ноль фоновой телеметрии: программа не собирает статистику использования, адреса ваших серверов или вводимые команды.',
      'privacy.s2.3': 'Сетевые запросы по желанию: проверка обновлений (OTA) обращается только к официальному репозиторию GitHub Releases и проверяет SHA-256 и подпись перед установкой.',
      'privacy.h2.3': '3. Сообщить об уязвимости',
      'privacy.s3.1': 'Если вы нашли проблему безопасности в приложении или на сайте, напишите напрямую на support@zilore.app или ознакомьтесь с файлом security.txt.',

      'e404.title': 'Страница не найдена',
      'e404.desc': 'Возможно, ссылка устарела или была введена с опечаткой.',
      'e404.home': 'Вернуться на connect.zilore.app',
      'e404.dl': 'Скачать на GitHub',

      'aria.theme.toLight': 'Переключить на светлую тему',
      'aria.theme.toDark': 'Переключить на тёмную тему',
      'aria.lang.switch': 'Switch language to English'
    },
    en: {
      'meta.home.title': 'Zilore Connect — Native SSH, SFTP & DevOps Workstation for Windows',
      'meta.home.desc': 'Fast native SSH client, dual-pane SFTP, live Linux monitoring, security audit, built-in editor, and 15 sandboxed modules for Windows 10/11.',
      'meta.privacy.title': 'Privacy & Security — Zilore Connect',
      'meta.privacy.desc': 'Privacy policy for connect.zilore.app and Zilore Connect desktop app: zero telemetry, zero trackers, local encryption.',
      'meta.notfound.title': '404 — Page Not Found · Zilore Connect',
      'meta.notfound.desc': 'The requested page on connect.zilore.app was not found.',

      'skip': 'Skip to main content',
      'nav.features': 'Features',
      'nav.security': 'Security',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'nav.cta': 'Download',
      'nav.home': 'Home',
      'nav.back': '← Back to Home',

      'hero.eyebrow': 'Windows 10 / 11 x64 · .NET 10 · Post-Quantum SSH',
      'hero.title': 'Unified SSH, SFTP & DevOps Workstation',
      'hero.lead': 'A fast native server administration tool without Electron bloat. Terminal, dual-pane SFTP, live telemetry, Linux security audit, and config editor — in one clean window.',
      'hero.download': 'Download Zilore Connect',
      'hero.github': 'View on GitHub',
      'hero.fact1': 'Native GPU rendering',
      'hero.fact2': 'Zero telemetry',
      'hero.fact3': 'English & Russian UI',

      'tab.terminal': 'Explorer & SFTP',
      'tab.security': 'Security',
      'tab.editor': 'Editor',
      'nav.screenshots': 'Screenshots',
      'hero.status': 'Native UI · 10 live screenshots',
      'tab.plugins': 'SDK v4.1 Plugins',
      'gal.kicker': 'Live interface',
      'gal.title': 'Real Screenshots of v1.0.0',
      'gal.desc': 'Click any screenshot to inspect it at full resolution. Supports keyboard arrow keys and Smart TV D-pad.',
      'gal.zoom': 'Zoom',
      'g1.title': 'Dual-Pane Explorer & SFTP',
      'g1.desc': 'Local Windows drive and remote SFTP server side by side with unified Ctrl+L address bar and telemetry.',
      'g2.title': 'Linux Security & Audit Center',
      'g2.desc': '20 modules, 100-point security score, full-width search, safe Dry-Run preview, and 1-click remediation.',
      'g3.title': 'Enterprise Hub: 15 SDK v4.1 Plugins',
      'g3.desc': 'Out-of-process Low-IL plugin isolation with RAM/CPU quotas, DPAPI v2 hardware entropy, and signature verification.',
      'g4.title': 'Built-in Multi-Tab Editor',
      'g4.desc': 'Multi-tab config editor with .bak backups, syntax highlighting, encoding controls, and always-on-top pinning.',
      'g5.title': 'Cloud Storage & Server Bridge',
      'g5.desc': 'Direct Zero-Disk transfers between S3/MinIO, Nextcloud, Google Drive, Yandex Disk, WebDAV, and SSH servers.',
      'g6.title': 'Server Backup & Restore Center',
      'g6.desc': 'Linux VPS/VDS snapshots (Web Stack, DBs, Docker) in tar.zst with schedules, Restic/Borg engines, and GFS 3-2-1.',
      'g7.title': 'DNS (DoH) & Network Diagnostics',
      'g7.desc': 'DNS/DoH inspector, SPF/DKIM/DMARC checks, TCP ports, Traceroute, MTR, iPerf3 throughput, and socket inspector.',
      'g8.title': 'Settings & 4 Windows 11 Fluent 2 Themes',
      'g8.desc': 'Auto OS, Light, Dark, and OLED themes, 90–125% UI scale, live font preview, and modular configuration.',
      'g9.title': 'Encrypted DNS (DoH/DoT/DoQ) & Anti-DPI',
      'g9.desc': 'Encrypted DoH/DoT/DoQ resolution, TLS 1.3 policy, ClientHello fragmentation, and SSH-over-TLS (443) tunneling.',
      'g10.title': 'Command Palette (Ctrl+K)',
      'g10.desc': 'Instant keyboard search across servers, snippets, and 72 built-in DevOps tools without touching the mouse.',
      'aria.lb.prev': 'Previous screenshot',
      'aria.lb.next': 'Next screenshot',
      'aria.lb.close': 'Close viewer',

      'features.kicker': 'What is inside',
      'features.title': 'Everything for your servers — without clutter',
      'features.desc': 'Zilore Connect replaces separate terminal, SFTP, config editor, and monitoring utilities with one responsive native .NET 10 desktop application.',

      'f1.title': 'Native GPU Terminal',
      'f1.desc': 'DirectWrite rendering with zero WebView2 overhead. Full htop, vim, and tmux fidelity, pop-out window, local ConPTY, and predictive local echo for high-latency links.',
      'f2.title': 'Dual-Pane SFTP',
      'f2.desc': 'Unified Ctrl+L address bar, folder comparison, batch multi-rename, resumable transfers, and automatic I/O tuning for NVMe, SSD, and rotational HDD drives.',
      'f3.title': 'Monitor, Docker, Cron & UFW',
      'f3.desc': 'Live CPU, RAM, disk, and network charts, process management, Docker/Podman containers, systemd services, interactive Cron jobs, and UFW firewall rules.',
      'f4.title': 'Linux Security Center',
      'f4.desc': 'Automated server hardening audit scored out of 100, safe Dry-Run preview mode, 1-click remediation commands, and HTML / SARIF compliance reports.',
      'f5.title': 'Live Editor, Archiver & HashTab',
      'f5.desc': 'Multi-tab remote SFTP editor, built-in archive manager (ZIP64, AES-256, 7z, tar.zst), and single-pass checksum verification across 8 hash algorithms.',
      'f6.title': '15 SDK v4.1 Plugins & TeamVault',
      'f6.desc': 'Modular extensions for Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, MikroTik, Keenetic, Hyper-V, AWS SSM, and self-hosted Zilore TeamVault.',

      'm1': 'automated tests with 0 warnings',
      'm2': 'signed SDK v4.1 plugin modules',
      'm3': 'browser memory wasted in terminal',
      'm4': 'Dark, Light, OLED & High Contrast',
      'm3.val': '0 MB',
      'm4.val': '4 themes',

      'sec.kicker': 'Security without compromises',
      'sec.title': 'Engineered for production infrastructure',
      'sec.desc': 'All passwords, keys, and server profiles stay locally on your PC. No account registration required and zero background telemetry.',
      's1.title': 'Post-Quantum Hybrid SSH (PQC)',
      's1.desc': 'Automatically negotiates mlkem768x25519-sha256 on modern OpenSSH servers with a live PQC badge in the status bar and strict fail-closed host key verification (TOFU).',
      's2.title': 'Encrypted Vault & Server Backup',
      's2.desc': 'Local Windows DPAPI protection plus 1-click backup and restore of all servers, passwords, and keys into a single .zilorevault file (AES-256-GCM, PBKDF2 210,000 iterations) and KeePass KDBX4 support.',
      's3.title': 'Isolated Plugin Sandbox',
      's3.desc': 'External modules execute out-of-process in PluginWorker with Low-IL restricted tokens, JobObject CPU/RAM quotas, and publisher SHA-256 certificate pinning.',
      's4.title': 'Verifiable Releases & SBOM',
      's4.desc': 'Every release ships with SHA256SUMS.txt checksums, CycloneDX SBOM component inventory, and built-in integrity checks before applying updates.',

      'dl.kicker': 'Download & verify',
      'dl.title.prefix': 'Download Zilore Connect ',
      'dl.desc': 'Requires Windows 10 (1809+) or Windows 11 (64-bit). All .NET 10 runtime components are bundled — no separate runtime downloads needed.',
      'dl.rec': 'Recommended',
      'dl.setup.title': 'Windows Installer (Setup EXE)',
      'dl.setup.desc': 'Full per-user or per-machine setup with shortcuts, automatic settings backup during upgrades, and clean uninstallation.',
      'dl.setup.btn': 'Download Setup.exe',
      'dl.port.badge': 'No install',
      'dl.port.title': 'Portable Edition (Portable ZIP)',
      'dl.port.desc': 'Extract to any folder or USB drive — all settings and encrypted profiles stay beside the executable with zero Windows registry entries.',
      'dl.port.btn': 'Download Portable ZIP',
      'dl.ent.badge': 'Enterprise / GPO',
      'dl.ent.title': 'MSI, Plugins & CLI',
      'dl.ent.desc': 'Enterprise MSI package with ADMX/ADML Group Policy templates, 15 signed .zpkg modules, and standalone zilore-cli.',
      'dl.ent.btn': 'All Release Files',

      'verify.title': 'Verify SHA-256 Checksum (PowerShell)',
      'verify.date.default': 'Source: GitHub Releases',
      'verify.date.prefix': 'Published: ',
      'verify.copy': 'Copy',
      'verify.copied': 'Copied',
      'verify.sums': 'Compare with SHA256SUMS.txt on GitHub',
      'verify.notes': 'Release Notes v1.0.0',
      'verify.docs': 'Documentation (RU / EN)',

      'faq.kicker': 'FAQ',
      'faq.title': 'Quick answers',
      'q1.q': 'How is Zilore Connect different from PuTTY, WinSCP, and Electron clients?',
      'q1.a': 'You no longer need three separate tools or hundreds of megabytes of RAM for an embedded browser. Zilore Connect combines a fast native terminal, dual-pane SFTP, editor, archiver, and Linux monitor in one Windows 11 workspace.',
      'q2.q': 'Why might Windows SmartScreen show a prompt on first launch?',
      'q2.a': 'SmartScreen scores new executables by download reputation until history builds up or an EV certificate is added. Always verify the SHA-256 checksum against the official GitHub Release before running.',
      'q3.q': 'Can I back up and move all servers, passwords, and keys to another PC?',
      'q3.a': 'Yes. In Settings → Servers or via right-click on the server list, choose "Backup all servers (.zilorevault)" to export a single AES-256-GCM encrypted file protected by your master password.',
      'q4.q': 'Does it work completely offline in air-gapped networks?',
      'q4.a': 'Completely. Zilore Connect requires no cloud account, runs fully offline, supports self-hosted ZiloreTeamVault.Server, and integrates with Windows GPO.',
      'q5.q': 'Where should I report bugs or request features?',
      'q5.a': 'Open an issue on GitHub Issues or email support@zilore.app. The app also includes a built-in sanitized diagnostic exporter that strips passwords and private IP addresses.',

      'footer.releases': 'Releases',
      'footer.privacy': 'Privacy',
      'footer.home': 'Home',

      'privacy.h1': 'Privacy & Security',
      'privacy.lead': 'Short and straightforward: how connect.zilore.app and the Zilore Connect desktop application handle your data.',
      'privacy.h2.1': '1. connect.zilore.app Website',
      'privacy.s1.1': 'Zero trackers or ads: this site uses no Google Analytics, advertising pixels, or external font/script CDNs.',
      'privacy.s1.2': 'Zero tracking cookies: no tracking cookies are set. Your selected theme and language are stored locally in your browser.',
      'privacy.s1.3': 'Hosting: static assets are served over HTTPS via GitHub Pages. The only optional request fetches the latest release metadata from the official GitHub API.',
      'privacy.h2.2': '2. Zilore Connect Desktop Application',
      'privacy.s2.1': 'Local-first storage: all server profiles, passwords, and private keys remain strictly on your machine protected by Windows DPAPI (or your master password inside an AES-256-GCM .zilorevault archive).',
      'privacy.s2.2': 'Zero background telemetry: the app never collects usage analytics, server addresses, or terminal commands.',
      'privacy.s2.3': 'Optional update checks: OTA checks query only the official GitHub Releases repository and verify SHA-256 checksums and signatures before launch.',
      'privacy.h2.3': '3. Report a Vulnerability',
      'privacy.s3.1': 'If you discover a security issue in the application or website, contact support@zilore.app or see security.txt.',

      'e404.title': 'Page Not Found',
      'e404.desc': 'The link may be outdated or mistyped.',
      'e404.home': 'Return to connect.zilore.app',
      'e404.dl': 'Download on GitHub',

      'aria.theme.toLight': 'Switch to light theme',
      'aria.theme.toDark': 'Switch to dark theme',
      'aria.lang.switch': 'Переключить язык на русский'
    }
  };

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ru',
    version: 'v1.0.0',
    setupFile: 'ZiloreConnect_Setup_v1.0.0_win-x64.exe',
    publishedAt: ''
  };

  function safeStorageGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeStorageSet(storage, key, val) {
    try { storage.setItem(key, val); } catch (e) { /* ignore private mode quota */ }
  }

  function getEffectiveTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
  }

  function syncThemeControls() {
    var theme = getEffectiveTheme();
    var dict = I18N[state.lang] || I18N.ru;
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      btn.setAttribute('aria-label', theme === 'dark' ? dict['aria.theme.toLight'] : dict['aria.theme.toDark']);
      btn.setAttribute('title', theme === 'dark' ? dict['aria.theme.toLight'] : dict['aria.theme.toDark']);
    }
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var color = theme === 'light' ? '#f3f3f3' : '#202020';
    for (var i = 0; i < metas.length; i++) {
      if (!metas[i].getAttribute('media')) {
        metas[i].setAttribute('content', color);
      }
    }
  }

  function applyTheme(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    document.documentElement.setAttribute('data-theme', theme);
    safeStorageSet(window.localStorage, 'zc_theme', theme);
    syncThemeControls();
  }

  function updateReleaseDateText() {
    var el = document.querySelector('[data-release-date]');
    if (!el) return;
    var dict = I18N[state.lang] || I18N.ru;
    if (state.publishedAt) {
      el.textContent = dict['verify.date.prefix'] + state.publishedAt;
    } else {
      el.textContent = dict['verify.date.default'];
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ru';
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    safeStorageSet(window.localStorage, 'zc_lang', state.lang);

    var page = document.body.getAttribute('data-page') || 'home';
    var titleKey = 'meta.' + page + '.title';
    var descKey = 'meta.' + page + '.desc';
    if (dict[titleKey]) document.title = dict[titleKey];
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && dict[descKey]) descMeta.setAttribute('content', dict[descKey]);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = state.lang === 'ru' ? 'EN' : 'RU';
      langBtn.setAttribute('aria-label', dict['aria.lang.switch']);
      langBtn.setAttribute('title', dict['aria.lang.switch']);
    }

    var heroDlLabel = document.querySelector('[data-hero-download-label]');
    if (heroDlLabel) {
      heroDlLabel.textContent = dict['hero.download'] + ' ' + state.version;
    }

    updateReleaseDateText();
    syncThemeControls();
    var openDlg = document.getElementById('lightbox');
    if (openDlg && openDlg.open) renderLightboxSlide();
  }

  function isSafeReleaseUrl(url) {
    if (typeof url !== 'string') return false;
    return url.indexOf(ALLOWED_RELEASE_PREFIX) === 0;
  }

  function formatMb(bytes) {
    if (typeof bytes !== 'number' || !isFinite(bytes) || bytes <= 0) return '';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function formatIsoDate(iso) {
    if (typeof iso !== 'string' || iso.length < 10) return '';
    var d = iso.slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '';
  }

  function applyReleaseData(data) {
    if (!data || typeof data !== 'object') return;
    if (typeof data.tag === 'string' && VERSION_REGEX.test(data.tag)) {
      state.version = data.tag.charAt(0).toLowerCase() === 'v' ? data.tag : 'v' + data.tag;
    }
    var verEls = document.querySelectorAll('[data-release-version]');
    for (var i = 0; i < verEls.length; i++) {
      verEls[i].textContent = state.version;
    }

    var dict = I18N[state.lang] || I18N.ru;
    var heroDlLabel = document.querySelector('[data-hero-download-label]');
    if (heroDlLabel) {
      heroDlLabel.textContent = dict['hero.download'] + ' ' + state.version;
    }

    if (data.publishedAt) {
      state.publishedAt = data.publishedAt;
      updateReleaseDateText();
    }

    if (data.setup && isSafeReleaseUrl(data.setup.url)) {
      var setupLink = document.querySelector('[data-release-asset="setup"]');
      var heroLink = document.querySelector('[data-release-primary]');
      if (setupLink) setupLink.setAttribute('href', data.setup.url);
      if (heroLink) heroLink.setAttribute('href', data.setup.url);
      var setupMeta = document.querySelector('[data-release-meta="setup"]');
      if (setupMeta && data.setup.sizeText) {
        setupMeta.textContent = 'win-x64 · ' + data.setup.sizeText + ' · ReadyToRun';
      }
      if (data.setup.name && FILENAME_REGEX.test(data.setup.name)) {
        state.setupFile = data.setup.name;
        var cmdEl = document.getElementById('sha-cmd');
        if (cmdEl) {
          cmdEl.textContent = 'Get-FileHash .\\' + state.setupFile + ' -Algorithm SHA256';
        }
      }
    }

    if (data.portable && isSafeReleaseUrl(data.portable.url)) {
      var portLink = document.querySelector('[data-release-asset="portable"]');
      if (portLink) portLink.setAttribute('href', data.portable.url);
      var portMeta = document.querySelector('[data-release-meta="portable"]');
      if (portMeta && data.portable.sizeText) {
        portMeta.textContent = 'win-x64 · ' + data.portable.sizeText + ' · Zero Registry';
      }
    }

    if (data.msi && isSafeReleaseUrl(data.msi.url)) {
      var msiMeta = document.querySelector('[data-release-meta="msi"]');
      if (msiMeta && data.msi.sizeText) {
        msiMeta.textContent = 'MSI ' + data.msi.sizeText + ' · GPO · 15 .zpkg · CLI';
      }
    }

    if (data.sumsUrl && isSafeReleaseUrl(data.sumsUrl)) {
      var sumsLink = document.querySelector('[data-release-sums]');
      if (sumsLink) sumsLink.setAttribute('href', data.sumsUrl);
    }
  }

  function parseGitHubRelease(raw) {
    if (!raw || typeof raw !== 'object' || typeof raw.tag_name !== 'string') return null;
    if (!VERSION_REGEX.test(raw.tag_name)) return null;

    var out = {
      tag: raw.tag_name,
      publishedAt: formatIsoDate(raw.published_at || ''),
      setup: null,
      portable: null,
      msi: null,
      sumsUrl: null
    };

    var assets = Array.isArray(raw.assets) ? raw.assets : [];
    for (var i = 0; i < assets.length; i++) {
      var a = assets[i];
      if (!a || typeof a.name !== 'string' || !isSafeReleaseUrl(a.browser_download_url)) continue;
      var lower = a.name.toLowerCase();
      var entry = {
        name: a.name,
        url: a.browser_download_url,
        sizeText: formatMb(a.size)
      };
      if (!out.setup && lower.indexOf('setup') !== -1 && lower.slice(-4) === '.exe') {
        out.setup = entry;
      } else if (!out.portable && lower.indexOf('portable') !== -1 && lower.slice(-4) === '.zip') {
        out.portable = entry;
      } else if (!out.msi && lower.slice(-4) === '.msi') {
        out.msi = entry;
      } else if (!out.sumsUrl && lower === 'sha256sums.txt') {
        out.sumsUrl = entry.url;
      }
    }
    return out;
  }

  function loadLatestRelease() {
    if (!document.querySelector('[data-release-asset="setup"]')) return;
    var cachedRaw = safeStorageGet(window.sessionStorage, RELEASE_CACHE_KEY);
    if (cachedRaw) {
      try {
        var cached = JSON.parse(cachedRaw);
        if (cached && typeof cached.ts === 'number' && (Date.now() - cached.ts) < RELEASE_CACHE_TTL_MS && cached.payload) {
          applyReleaseData(cached.payload);
          return;
        }
      } catch (e) { /* ignore malformed cache */ }
    }

    if (typeof window.fetch !== 'function') return;
    var controller = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, 5000) : null;

    window.fetch(API_LATEST_URL, {
      method: 'GET',
      headers: { 'Accept': 'application/vnd.github+json' },
      cache: 'default',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller ? controller.signal : undefined
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.json();
      })
      .then(function (json) {
        var parsed = parseGitHubRelease(json);
        if (!parsed) return;
        safeStorageSet(window.sessionStorage, RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), payload: parsed }));
        applyReleaseData(parsed);
      })
      .catch(function () {
        // Offline or rate-limited: static v1.0.0 release links remain active
      })
      .finally(function () {
        if (timer !== null) window.clearTimeout(timer);
      });
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll('[data-copy-target]');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-copy-target');
          var target = targetId ? document.getElementById(targetId) : null;
          var text = target ? target.textContent : '';
          if (!text) return;

          var onCopied = function () {
            var dict = I18N[state.lang] || I18N.ru;
            var lbl = btn.querySelector('[data-copy-label]');
            btn.classList.add('is-copied');
            if (lbl) lbl.textContent = dict['verify.copied'];
            window.setTimeout(function () {
              btn.classList.remove('is-copied');
              var curDict = I18N[state.lang] || I18N.ru;
              if (lbl) lbl.textContent = curDict['verify.copy'];
            }, 2000);
          };

          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(onCopied).catch(function () {
              fallbackCopy(text, onCopied);
            });
          } else {
            fallbackCopy(text, onCopied);
          }
        });
      })(buttons[i]);
    }
  }

  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'sr-only';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) { /* clipboard blocked */ }
  }

  function initShowcaseAccessibility() {
    var radios = document.querySelectorAll('.showcase-radio');
    var labels = document.querySelectorAll('.showcase-tab');
    if (!radios.length || !labels.length) return;

    function syncAria() {
      for (var i = 0; i < radios.length; i++) {
        if (labels[i]) {
          labels[i].setAttribute('aria-selected', radios[i].checked ? 'true' : 'false');
          labels[i].setAttribute('tabindex', radios[i].checked ? '0' : '-1');
        }
      }
    }

    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener('change', syncAria);
    }

    for (var j = 0; j < labels.length; j++) {
      (function (idx) {
        labels[idx].addEventListener('keydown', function (ev) {
          var next = idx;
          if (ev.key === 'ArrowRight') next = (idx + 1) % radios.length;
          else if (ev.key === 'ArrowLeft') next = (idx - 1 + radios.length) % radios.length;
          else if (ev.key === 'Home') next = 0;
          else if (ev.key === 'End') next = radios.length - 1;
          else if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            radios[idx].checked = true;
            syncAria();
            return;
          } else {
            return;
          }
          ev.preventDefault();
          radios[next].checked = true;
          syncAria();
          labels[next].focus();
        });
      })(j);
    }
    syncAria();
  }

  function initScrollSpy() {
    if (typeof window.IntersectionObserver !== 'function') return;
    var links = document.querySelectorAll('.main-nav .nav-link[href^="#"]');
    if (!links.length) return;

    var map = {};
    var targets = [];
    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) {
        map[id] = links[i];
        targets.push(sec);
      }
    }
    if (!targets.length) return;

    var observer = new window.IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          var activeId = entries[k].target.id;
          for (var m = 0; m < links.length; m++) {
            links[m].classList.remove('is-active');
          }
          if (map[activeId]) map[activeId].classList.add('is-active');
        }
      }
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    for (var t = 0; t < targets.length; t++) {
      observer.observe(targets[t]);
    }
  }

    var GALLERY_SHOTS = [
    { src: 'assets/screenshots/01-main-explorer.webp', w: 1585, h: 914, key: 'g1' },
    { src: 'assets/screenshots/02-security-center.webp', w: 1207, h: 763, key: 'g2' },
    { src: 'assets/screenshots/03-enterprise-plugins.webp', w: 1037, h: 701, key: 'g3' },
    { src: 'assets/screenshots/04-live-editor.webp', w: 1026, h: 672, key: 'g4' },
    { src: 'assets/screenshots/05-cloud-bridge.webp', w: 1163, h: 691, key: 'g5' },
    { src: 'assets/screenshots/06-server-backup.webp', w: 1144, h: 732, key: 'g6' },
    { src: 'assets/screenshots/07-network-diagnostics.webp', w: 1065, h: 731, key: 'g7' },
    { src: 'assets/screenshots/08-settings-themes.webp', w: 1243, h: 781, key: 'g8' },
    { src: 'assets/screenshots/09-dns-antidpi.webp', w: 1246, h: 781, key: 'g9' },
    { src: 'assets/screenshots/10-command-palette.webp', w: 687, h: 552, key: 'g10' }
  ];

  var lightboxState = {
    index: 0,
    lastTrigger: null
  };

  function renderLightboxSlide() {
    var dlg = document.getElementById('lightbox');
    if (!dlg) return;
    var item = GALLERY_SHOTS[lightboxState.index];
    if (!item) return;
    var dict = I18N[state.lang] || I18N.ru;
    var title = dict[item.key + '.title'] || 'Zilore Connect';
    var desc = dict[item.key + '.desc'] || '';

    var img = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    var descEl = document.getElementById('lightbox-desc');
    var cntEl = document.getElementById('lightbox-counter');
    if (img) {
      img.setAttribute('src', item.src);
      img.setAttribute('width', String(item.w));
      img.setAttribute('height', String(item.h));
      img.setAttribute('alt', title);
    }
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (cntEl) cntEl.textContent = (lightboxState.index + 1) + ' / ' + GALLERY_SHOTS.length;

    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var closeBtn = document.getElementById('lightbox-close');
    if (prevBtn) prevBtn.setAttribute('aria-label', dict['aria.lb.prev']);
    if (nextBtn) nextBtn.setAttribute('aria-label', dict['aria.lb.next']);
    if (closeBtn) closeBtn.setAttribute('aria-label', dict['aria.lb.close']);
  }

  function initLightbox() {
    var dlg = document.getElementById('lightbox');
    if (!dlg) return;
    var triggers = document.querySelectorAll('[data-lightbox-index]');
    if (!triggers.length) return;

    function openAt(idx, triggerEl) {
      var safeIdx = ((idx % GALLERY_SHOTS.length) + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
      lightboxState.index = safeIdx;
      lightboxState.lastTrigger = triggerEl || null;
      renderLightboxSlide();
      if (typeof dlg.showModal === 'function') {
        if (!dlg.open) dlg.showModal();
      } else {
        dlg.setAttribute('open', '');
      }
      var closeBtn = document.getElementById('lightbox-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (typeof dlg.close === 'function' && dlg.open) {
        dlg.close();
      } else {
        dlg.removeAttribute('open');
      }
    }

    function step(delta) {
      lightboxState.index = (lightboxState.index + delta + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
      renderLightboxSlide();
    }

    for (var i = 0; i < triggers.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var rawIdx = parseInt(btn.getAttribute('data-lightbox-index') || '0', 10);
          openAt(isNaN(rawIdx) ? 0 : rawIdx, btn);
        });
      })(triggers[i]);
    }

    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var closeBtn = document.getElementById('lightbox-close');
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    dlg.addEventListener('click', function (ev) {
      if (ev.target === dlg) closeLightbox();
    });

    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); step(-1); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); step(1); }
    });

    dlg.addEventListener('close', function () {
      if (lightboxState.lastTrigger && typeof lightboxState.lastTrigger.focus === 'function') {
        lightboxState.lastTrigger.focus();
      }
    });
  }

  function initControls() {
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(getEffectiveTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'ru' ? 'en' : 'ru');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initControls();
    applyLanguage(state.lang);
    initCopyButtons();
    initShowcaseAccessibility();
    initScrollSpy();
    initLightbox();
    loadLatestRelease();
  });
})();
