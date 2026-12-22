'use strict';
(function () {
  var REPO_OWNER = 'Zilore-Anatoliy';
  var REPO_NAME = 'Zilore-Connect';
  var ALLOWED_RELEASE_HOST = 'github.com';
  var ALLOWED_RELEASE_PATH_PREFIX = '/' + REPO_OWNER + '/' + REPO_NAME + '/releases/';
  var API_LATEST_URL = 'https://api.github.com/repos/' + REPO_OWNER + '/' + REPO_NAME + '/releases/latest';
  var RELEASE_CACHE_KEY = 'zc_release_cache_v2';
  var RELEASE_CACHE_TTL_MS = 15 * 60 * 1000;
  var VERSION_REGEX = /^[vV]?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
  var FILENAME_REGEX = /^[A-Za-z0-9._-]{3,120}$/;
  var SIZETEXT_REGEX = /^\d+(?:\.\d)? MB$/;
  var ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

  var DOC_LINKS = {
    ru: {
      guide: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/USER_GUIDE_RU.md',
      keys: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/KEYBOARD_SHORTCUTS_RU.md'
    },
    en: {
      guide: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/USER_GUIDE_EN.md',
      keys: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/KEYBOARD_SHORTCUTS_EN.md'
    }
  };

  var GIFT_WISHES = {
    ru: [
      'С наступающим 2027! Совет: нажмите Ctrl+K в Zilore Connect, чтобы за секунду найти любой сервер, сниппет или инструмент.',
      'Пусть в 2027 году аптайм держится на 99.99%! Совет: при подключении к OpenSSH проверьте зелёный значок PQC в нижней строке.',
      'Ни одного потерянного конфига в новом году! Совет: сохраните все серверы с паролями и ключами в один зашифрованный файл .zilorevault.',
      'Спокойных дежурств и быстрых релизов! Совет: включите предпросмотр (Dry-Run) в Центре безопасности, чтобы проверить команду до запуска.',
      'Счастливого Нового 2027 года! Совет: кнопка с булавкой (Pin) закрепляет консоль, монитор или редактор поверх всех окон Windows.'
    ],
    en: [
      'Happy New Year 2027! Tip: press Ctrl+K in Zilore Connect to jump straight to any server, snippet, or tool in one second.',
      'Wishing you 99.99% uptime in 2027! Tip: look for the green PQC badge in the status bar confirming post-quantum SSH encryption.',
      'Zero lost configs in the new year! Tip: back up all servers, passwords, and keys into one AES-256 .zilorevault file in a single click.',
      'Smooth deployments and quiet nights! Tip: toggle Dry-Run preview in the Linux Security Center to inspect commands before execution.',
      'Have a wonderful 2027! Tip: use the Pin button in Terminal, Monitor, Editor, VNC, or RDP to keep critical windows always on top.'
    ]
  };

  var I18N = {
    ru: {
      'meta.home.title': 'Zilore Connect — Быстрая рабочая станция SSH, SFTP и DevOps для Windows',
      'meta.home.desc': 'Нативный клиент SSH с постквантовой защитой, двухпанельный SFTP, мониторинг Linux, аудит безопасности, встроенный редактор и 15 готовых модулей для Windows 10/11.',
      'meta.privacy.title': 'Приватность и безопасность — Zilore Connect',
      'meta.privacy.desc': 'Политика приватности сайта connect.zilore.app и приложения Zilore Connect: ноль телеметрии, ноль трекеров, локальное шифрование.',
      'meta.notfound.title': '404 — Страница не найдена · Zilore Connect',
      'meta.notfound.desc': 'Запрошенная страница на connect.zilore.app не найдена.',

      'skip': 'Перейти к основному содержанию',
      'nav.features': 'Возможности',
      'nav.screenshots': 'Скриншоты',
      'nav.security': 'Безопасность',
      'nav.download': 'Скачать',
      'nav.faq': 'Вопросы',
      'nav.cta': 'Скачать',
      'nav.home': 'На главную',
      'nav.back': '← На главную',

      'hero.eyebrow': 'Windows 10 / 11 · Постквантовый SSH',
      'hero.ny': 'С наступающим 2027 годом!',
      'hero.title': 'Единая рабочая станция SSH, SFTP и DevOps',
      'hero.lead': 'Быстрая нативная программа для управления серверами без тяжести Electron. Терминал, двухпанельный SFTP, живой мониторинг, проверка безопасности Linux и встроенный редактор — в одном чистом окне.',
      'hero.download': 'Скачать Zilore Connect',
      'hero.github': 'Открыть на GitHub',
      'hero.fact1': 'Мгновенный запуск без браузерного движка',
      'hero.fact2': 'Ноль телеметрии и аккаунтов',
      'hero.fact3': 'Русский и английский интерфейс',
      'hero.status': 'Нативный интерфейс · 10 живых скриншотов',
      'hero.status.right': '15 модулей · Офлайн-готовность',

      'tab.terminal': 'Проводник и SFTP',
      'tab.security': 'Безопасность',
      'tab.plugins': 'Модули и облака',
      'tab.editor': 'Редактор',

      'features.kicker': 'Что внутри',
      'features.title': 'Всё нужное для серверов — без перегруза и лишних окон',
      'features.desc': 'Zilore Connect заменяет связку из терминала, SFTP-клиента, редактора конфигов и утилит мониторинга одним быстрым и понятным приложением.',

      'f1.title': 'Быстрый нативный терминал',
      'f1.desc': 'Плавная отрисовка шрифтов без нагрузки встроенного браузера. Чёткая работа htop, vim и tmux, отдельное выносное окно, локальная консоль и быстрый отклик даже при слабом интернете.',
      'f1.tag': 'SSH · Локальная консоль · Авто-переподключение',
      'f2.title': 'Двухпанельный SFTP',
      'f2.desc': 'Удобная адресная строка Ctrl+L, сравнение папок, групповое переименование, докачка после обрывов и бережная работа с любыми дисками — NVMe, SSD и HDD.',
      'f2.tag': 'Быстрая передача · Сравнение · Докачка',
      'f3.title': 'Монитор, Docker, Cron и UFW',
      'f3.desc': 'Живые графики процессора, памяти, дисков и сети, список процессов, управление контейнерами Docker, службами systemd, задачами Cron и правилами файрвола.',
      'f3.tag': 'Мониторинг · Контейнеры · Файрвол',
      'f4.title': 'Центр безопасности Linux',
      'f4.desc': 'Проверка настроек сервера с понятной оценкой до 100 баллов, безопасным предпросмотром команд перед выполнением, исправлением замечаний в 1 клик и готовыми отчётами.',
      'f4.tag': 'Аудит сервера · Предпросмотр · Отчёты',
      'f5.title': 'Редактор, архиватор и HashTab',
      'f5.desc': 'Редактирование конфигов прямо на сервере с автобэкапом .bak, встроенный архиватор (ZIP, 7z, tar.zst с паролем) и быстрая сверка контрольных сумм файлов.',
      'f5.tag': 'Редактор по SFTP · Архивы · Проверка хешей',
      'f6.title': '15 готовых модулей и облака',
      'f6.desc': 'Подключаемые расширения для Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, MikroTik, Keenetic, Hyper-V, AWS, облачных дисков и командного хранилища TeamVault.',
      'f6.tag': 'Облака · Роутеры · Виртуализация',

      'm1.val': '100% нативно',
      'm1': 'без тяжёлого движка Electron',
      'm2.val': '15 модулей',
      'm2': 'для облаков, серверов и роутеров',
      'm3': 'постквантовая защита соединения',
      'm4.val': '4 темы',
      'm4': 'Светлая, Тёмная, OLED и Контраст',

      'gal.kicker': 'Живой интерфейс',
      'gal.title': 'Скриншоты программы v1.0.0',
      'gal.desc': 'Нажмите на любой экран, чтобы рассмотреть детали в полном разрешении. На смартфонах работают свайпы, на ПК и ТВ — стрелки.',
      'gal.zoom': 'Увеличить',
      'gal.f.all': 'Все (10)',
      'gal.f.workspace': 'Интерфейс (4)',
      'gal.f.security': 'Безопасность (3)',
      'gal.f.network': 'Сеть и облака (3)',
      'g1.title': 'Двухпанельный проводник и SFTP',
      'g1.desc': 'Локальный диск Windows и удалённый SFTP-сервер рядом в одном окне с быстрой строкой пути Ctrl+L.',
      'g2.title': 'Центр безопасности и аудита Linux',
      'g2.desc': 'Наглядная проверка защиты сервера, удобный поиск, предпросмотр команд перед запуском и исправления в один клик.',
      'g3.title': 'Каталог расширений: 15 готовых модулей',
      'g3.desc': 'Готовые интеграции с облаками и роутерами в изолированной защищённой среде с проверкой подписи.',
      'g4.title': 'Встроенный текстовый редактор',
      'g4.desc': 'Удобный редактор конфигов с вкладками, резервными копиями .bak, подсветкой синтаксиса и закреплением поверх окон.',
      'g5.title': 'Облачный мост (Облако ⇄ Сервер)',
      'g5.desc': 'Передача файлов напрямую между S3, Nextcloud, Google Drive, Яндекс Диском, WebDAV и вашим сервером.',
      'g6.title': 'Резервное копирование серверов',
      'g6.desc': 'Снимки сайтов, баз данных и контейнеров Docker по расписанию с выгрузкой в облако или на диск.',
      'g7.title': 'DNS и сетевая диагностика',
      'g7.desc': 'Проверка DNS, почтовых записей, открытых портов, трассировки маршрута и скорости канала в одном окне.',
      'g8.title': 'Настройки и 4 темы оформления',
      'g8.desc': 'Светлая, Тёмная, OLED и Авто ОС, плавный масштаб шрифта 90–125% и понятный интерфейс Windows 11.',
      'g9.title': 'Шифрованный DNS и защита канала',
      'g9.desc': 'Защищённый DNS (DoH / DoT / DoQ), современный TLS 1.3 и стабильное подключение на сложных сетях.',
      'g10.title': 'Командная палитра (Ctrl+K)',
      'g10.desc': 'Мгновенный поиск по серверам, сохранённым командам и встроенным инструментам прямо с клавиатуры.',

      'sec.kicker': 'Надёжная защита',
      'sec.title': 'Ваши ключи и серверы принадлежат только вам',
      'sec.desc': 'Все пароли, ключи и профили хранятся локально на вашем компьютере. Программа не требует регистрации и не собирает телеметрию.',
      's1.title': 'Постквантовое шифрование SSH (PQC)',
      's1.desc': 'На современных серверах OpenSSH автоматически включается гибридный постквантовый обмен ключами (mlkem768x25519) с индикатором PQC в нижней строке и строгой защитой от подмены сервера.',
      's2.title': 'Зашифрованное хранилище и бэкап серверов',
      's2.desc': 'Данные на ПК защищены средствами Windows. В любой момент все серверы с логинами, паролями и ключами можно сохранить в один зашифрованный файл .zilorevault (AES-256) или открыть базу KeePass.',
      's3.title': 'Изолированная защита расширений',
      's3.desc': 'Подключаемые модули работают в отдельной песочнице с ограниченными правами, контролем памяти и проверкой цифровой подписи — расширение не может вмешаться в основную программу.',
      's4.title': 'Проверка подлинности и ноль телеметрии',
      's4.desc': 'Каждый выпуск публикуется с контрольными суммами SHA-256, а встроенное обновление всегда сверяет целостность файла до запуска. Никакого скрытого сбора данных.',

      'dl.kicker': 'Загрузка и установка',
      'dl.title.prefix': 'Скачать Zilore Connect ',
      'dl.desc': 'Для Windows 10 (1809+) и Windows 11 (64-bit). Все необходимые системные библиотеки уже внутри — ничего дополнительно скачивать не придётся.',
      'dl.rec': 'Рекомендуется',
      'dl.setup.title': 'Установщик Windows (Setup EXE)',
      'dl.setup.desc': 'Быстрая установка для себя или всех пользователей с ярлыками, сохранением настроек при обновлении и аккуратным удалением.',
      'dl.setup.btn': 'Скачать Setup.exe',
      'dl.port.badge': 'Без установки',
      'dl.port.title': 'Портативная версия (Portable ZIP)',
      'dl.port.desc': 'Распакуйте в любую папку или на флешку — настройки и профили хранятся рядом с программой, без записей в реестр Windows.',
      'dl.port.btn': 'Скачать Portable ZIP',
      'dl.ent.badge': 'Для компаний',
      'dl.ent.title': 'MSI, модули и CLI',
      'dl.ent.desc': 'Корпоративный пакет MSI с политиками GPO, набор из 15 подключаемых модулей и консольная утилита zilore-cli.',
      'dl.ent.btn': 'Все файлы релиза',

      'verify.title': 'Проверка подлинности файла (SHA-256 в PowerShell)',
      'verify.date.default': 'Источник: GitHub Releases',
      'verify.date.prefix': 'Опубликован: ',
      'verify.copy': 'Копировать',
      'verify.copied': 'Скопировано',
      'verify.selectHint': 'Выделено (Ctrl+C)',
      'verify.sums': 'Сверить с SHA256SUMS.txt на GitHub',
      'verify.notes': 'Что нового в v1.0.0',
      'verify.docs': 'Руководства (RU / EN)',

      'faq.kicker': 'Частые вопросы',
      'faq.title': 'Коротко о главном',
      'q1.q': 'Чем Zilore Connect отличается от PuTTY, WinSCP и Electron-клиентов?',
      'q1.a': 'Вам не нужно держать открытыми три разные программы и тратить сотни мегабайт RAM на встроенный браузер. Zilore Connect объединяет быстрый нативный терминал, двухпанельный SFTP, редактор, архиватор и мониторинг Linux в едином интерфейсе Windows 11.',
      'q2.q': 'Почему Windows SmartScreen может показать предупреждение при первом запуске?',
      'q2.a': 'SmartScreen оценивает репутацию новых программ по статистике скачиваний, пока приложение набирает историю установок. Перед запуском всегда можно сверить SHA-256 файла с официальным релизом на GitHub.',
      'q3.q': 'Можно ли перенести все серверы, пароли и ключи на другой ПК?',
      'q3.a': 'Да. В разделе «Настройки → Серверы» или по правому клику на списке серверов нажмите «Бэкап всех серверов (.zilorevault)» — программа создаст один зашифрованный файл AES-256 с вашим мастер-паролем, который восстанавливается в один клик на новом компьютере.',
      'q4.q': 'Работает ли программа в закрытых сетях без доступа в интернет?',
      'q4.a': 'Полностью. Zilore Connect не требует облачного аккаунта, работает полностью офлайн, поддерживает собственный сервер командных секретов TeamVault и групповые политики Windows.',
      'q5.q': 'Куда сообщать об ошибках или предложить новую функцию?',
      'q5.a': 'Откройте задачу в GitHub Issues или напишите на support@zilore.app. В самой программе есть кнопка создания очищенного отчёта диагностики без паролей и личных IP-адресов.',

      'ny.card.title': 'С наступающим Новым 2027 годом!',
      'ny.card.title.arrived': 'С Новым 2027 годом!',
      'ny.card.desc': 'Пусть серверы работают без единого сбоя, аптайм бьёт рекорды, а праздники пройдут спокойно и без ночных алертов.',
      'ny.cd.d': 'дн',
      'ny.cd.h': 'ч',
      'ny.cd.m': 'мин',
      'ny.cd.s': 'сек',
      'ny.gift.btn': 'Открыть новогоднее пожелание',
      'ny.gift.next': 'Ещё одно пожелание',
      'sup.title': 'Документация и помощь',
      'sup.desc': 'Нужна подсказка по настройке или есть идея для следующей версии? Мы всегда на связи.',
      'sup.guide': 'Руководство пользователя',
      'sup.keys': 'Горячие клавиши',
      'sup.issues': 'Сообщить о проблеме (GitHub)',

      'footer.ny': 'С наступающим 2027 годом!',
      'footer.releases': 'Релизы',
      'footer.privacy': 'Приватность',
      'footer.home': 'Главная',

      'privacy.h1': 'Приватность и безопасность',
      'privacy.lead': 'Коротко и без юридической воды: как обращаются с данными сайт connect.zilore.app и настольное приложение Zilore Connect.',
      'privacy.h2.1': '1. Сайт connect.zilore.app',
      'privacy.s1.1': 'Без трекеров и рекламы: на сайте нет Google Analytics, Яндекс.Метрики, рекламных пикселей и сторонних шрифтов.',
      'privacy.s1.2': 'Без файлов cookie: сайт не устанавливает отслеживающие cookie. Выбранная тема, язык и новогодний режим хранятся только локально в вашем браузере.',
      'privacy.s1.3': 'Хостинг: статические файлы обслуживаются через GitHub Pages по защищённому соединению HTTPS. Единственный опциональный сетевой запрос — получение номера последнего релиза из официального GitHub API.',
      'privacy.h2.2': '2. Приложение Zilore Connect',
      'privacy.s2.1': 'Локальное хранение: все профили серверов, пароли и приватные ключи остаются исключительно на вашем устройстве и защищены средствами Windows (либо вашим мастер-паролем в контейнере .zilorevault на базе AES-256).',
      'privacy.s2.2': 'Ноль фоновой телеметрии: программа не собирает статистику использования, адреса ваших серверов или вводимые команды.',
      'privacy.s2.3': 'Сетевые запросы по желанию: проверка обновлений обращается только к официальному репозиторию GitHub Releases и проверяет SHA-256 и подпись перед установкой.',
      'privacy.h2.3': '3. Сообщить об уязвимости',
      'privacy.s3.1': 'Если вы нашли проблему безопасности в приложении или на сайте, напишите напрямую на support@zilore.app или ознакомьтесь с файлом security.txt.',

      'e404.title': 'Страница не найдена',
      'e404.desc': 'Возможно, ссылка устарела или была введена с опечаткой.',
      'e404.home': 'Вернуться на connect.zilore.app',
      'e404.dl': 'Скачать на GitHub',

      'aria.theme.toLight': 'Переключить на светлую тему',
      'aria.theme.toDark': 'Переключить на тёмную тему',
      'aria.lang.switch': 'Switch language to English',
      'aria.festive.off': 'Выключить новогоднее оформление',
      'aria.festive.on': 'Включить новогоднее оформление',
      'aria.top': 'Наверх',
      'aria.lb.prev': 'Предыдущий скриншот',
      'aria.lb.next': 'Следующий скриншот',
      'aria.lb.close': 'Закрыть просмотр'
    },
    en: {
      'meta.home.title': 'Zilore Connect — Fast Native SSH, SFTP & DevOps Workstation for Windows',
      'meta.home.desc': 'Native SSH client with Post-Quantum encryption, dual-pane SFTP, Linux monitor, security audit, built-in editor, and 15 ready-made modules for Windows 10/11.',
      'meta.privacy.title': 'Privacy & Security — Zilore Connect',
      'meta.privacy.desc': 'Privacy policy for connect.zilore.app and Zilore Connect desktop app: zero telemetry, zero trackers, local encryption.',
      'meta.notfound.title': '404 — Page Not Found · Zilore Connect',
      'meta.notfound.desc': 'The requested page on connect.zilore.app was not found.',

      'skip': 'Skip to main content',
      'nav.features': 'Features',
      'nav.screenshots': 'Screenshots',
      'nav.security': 'Security',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'nav.cta': 'Download',
      'nav.home': 'Home',
      'nav.back': '← Back to Home',

      'hero.eyebrow': 'Windows 10 / 11 · Post-Quantum SSH',
      'hero.ny': 'Happy New Year 2027!',
      'hero.title': 'Unified SSH, SFTP & DevOps Workstation',
      'hero.lead': 'A fast native server management tool without Electron bloat. Terminal, dual-pane SFTP, live monitoring, Linux security audit, and config editor — in one clean window.',
      'hero.download': 'Download Zilore Connect',
      'hero.github': 'View on GitHub',
      'hero.fact1': 'Instant launch with zero browser bloat',
      'hero.fact2': 'Zero telemetry or cloud accounts',
      'hero.fact3': 'English & Russian interface',
      'hero.status': 'Native UI · 10 live screenshots',
      'hero.status.right': '15 Modules · Offline-Ready',

      'tab.terminal': 'Explorer & SFTP',
      'tab.security': 'Security',
      'tab.plugins': 'Modules & Cloud',
      'tab.editor': 'Editor',

      'features.kicker': 'What is inside',
      'features.title': 'Everything for your servers — without clutter',
      'features.desc': 'Zilore Connect replaces separate terminal, SFTP, config editor, and monitoring utilities with one fast and intuitive Windows app.',

      'f1.title': 'Fast Native Terminal',
      'f1.desc': 'Crisp font rendering with zero browser engine overhead. Full htop, vim, and tmux fidelity, pop-out window, local console, and responsive typing even on high-latency links.',
      'f1.tag': 'SSH · Local Console · Auto-Reconnect',
      'f2.title': 'Dual-Pane SFTP',
      'f2.desc': 'Unified Ctrl+L address bar, folder comparison, batch multi-rename, resumable transfers, and automatic speed tuning for NVMe, SSD, and HDD drives.',
      'f2.tag': 'Fast Transfers · Folder Diff · Resume',
      'f3.title': 'Monitor, Docker, Cron & UFW',
      'f3.desc': 'Live CPU, RAM, disk, and network charts, process manager, Docker containers, systemd services, interactive Cron jobs, and firewall rules.',
      'f3.tag': 'Live Monitor · Containers · Firewall',
      'f4.title': 'Linux Security Center',
      'f4.desc': 'Automated server check scored out of 100, safe Dry-Run command preview, 1-click fixes for common issues, and clean exportable audit reports.',
      'f4.tag': 'Server Audit · Dry-Run · Reports',
      'f5.title': 'Live Editor, Archiver & HashTab',
      'f5.desc': 'Edit server configs directly over SFTP with automatic .bak backups, manage ZIP/7z/tar.zst archives with encryption, and verify file checksums in one pass.',
      'f5.tag': 'Remote Editor · Archives · Checksums',
      'f6.title': '15 Ready-Made Modules & Clouds',
      'f6.desc': 'Extensions for Proxmox, Kubernetes, Hetzner, Selectel, Timeweb, MikroTik, Keenetic, Hyper-V, AWS, cloud storage drives, and self-hosted TeamVault.',
      'f6.tag': 'Clouds · Routers · Virtualization',

      'm1.val': '100% Native',
      'm1': 'zero heavy Electron runtime',
      'm2.val': '15 Modules',
      'm2': 'for clouds, servers, and routers',
      'm3': 'post-quantum connection protection',
      'm4.val': '4 Themes',
      'm4': 'Light, Dark, OLED & High Contrast',

      'gal.kicker': 'Live interface',
      'gal.title': 'Screenshots of v1.0.0',
      'gal.desc': 'Click any screenshot to inspect details at full resolution. Swipe on mobile/tablet or use arrow keys on PC and Smart TV.',
      'gal.zoom': 'Zoom',
      'gal.f.all': 'All (10)',
      'gal.f.workspace': 'Workspace (4)',
      'gal.f.security': 'Security (3)',
      'gal.f.network': 'Network & Cloud (3)',
      'g1.title': 'Dual-Pane Explorer & SFTP',
      'g1.desc': 'Local Windows drive and remote SFTP server side by side with unified Ctrl+L address bar.',
      'g2.title': 'Linux Security & Audit Center',
      'g2.desc': 'Visual server hardening check, full-width search, safe Dry-Run preview, and 1-click fixes.',
      'g3.title': 'Extension Hub: 15 Built-in Modules',
      'g3.desc': 'Ready-made cloud and router integrations running in an isolated sandbox with signature verification.',
      'g4.title': 'Built-in Multi-Tab Editor',
      'g4.desc': 'Multi-tab config editor with .bak backups, syntax highlighting, encoding switcher, and always-on-top pin.',
      'g5.title': 'Cloud Storage & Server Bridge',
      'g5.desc': 'Direct file transfers between S3, Nextcloud, Google Drive, Yandex Disk, WebDAV, and your servers.',
      'g6.title': 'Server Backup & Restore Center',
      'g6.desc': 'Scheduled snapshots of websites, databases, and Docker containers with cloud or local storage export.',
      'g7.title': 'DNS & Network Diagnostics',
      'g7.desc': 'DNS and mail records check, TCP port scanner, traceroute, MTR, and bandwidth test in one window.',
      'g8.title': 'Settings & 4 Visual Themes',
      'g8.desc': 'Light, Dark, OLED, and Auto OS themes, 90–125% font scaling, and clean Windows 11 layout.',
      'g9.title': 'Encrypted DNS & Channel Protection',
      'g9.desc': 'Encrypted DoH / DoT / DoQ lookup, modern TLS 1.3, and reliable connections on restricted networks.',
      'g10.title': 'Command Palette (Ctrl+K)',
      'g10.desc': 'Instant keyboard search across servers, saved commands, and built-in tools without leaving the keyboard.',

      'sec.kicker': 'Solid protection',
      'sec.title': 'Your keys and servers belong strictly to you',
      'sec.desc': 'All passwords, keys, and server profiles stay locally on your PC. No registration required and zero telemetry.',
      's1.title': 'Post-Quantum SSH Encryption (PQC)',
      's1.desc': 'Automatically negotiates hybrid post-quantum key exchange (mlkem768x25519) on modern OpenSSH servers with a live PQC badge and strict host key verification.',
      's2.title': 'Encrypted Vault & 1-Click Server Backup',
      's2.desc': 'Local credentials are protected by Windows security. Export all servers, passwords, and keys into a single AES-256 .zilorevault backup or open KeePass databases anytime.',
      's3.title': 'Isolated Extension Sandbox',
      's3.desc': 'Connected modules run inside a restricted sandbox with memory/CPU limits and digital signature checks, keeping the main application safe.',
      's4.title': 'File Verification & Zero Telemetry',
      's4.desc': 'Every release ships with SHA-256 checksums, and built-in updates verify file integrity before launching. Zero hidden data collection.',

      'dl.kicker': 'Download & install',
      'dl.title.prefix': 'Download Zilore Connect ',
      'dl.desc': 'For Windows 10 (1809+) and Windows 11 (64-bit). All required runtime libraries are bundled — nothing extra to download.',
      'dl.rec': 'Recommended',
      'dl.setup.title': 'Windows Installer (Setup EXE)',
      'dl.setup.desc': 'Quick per-user or system-wide setup with shortcuts, automatic settings backup on upgrades, and clean uninstallation.',
      'dl.setup.btn': 'Download Setup.exe',
      'dl.port.badge': 'No install',
      'dl.port.title': 'Portable Edition (Portable ZIP)',
      'dl.port.desc': 'Extract to any folder or USB drive — all settings and profiles stay beside the app with zero Windows registry changes.',
      'dl.port.btn': 'Download Portable ZIP',
      'dl.ent.badge': 'For teams',
      'dl.ent.title': 'MSI, Modules & CLI',
      'dl.ent.desc': 'Enterprise MSI package with Windows GPO policies, 15 modular extensions, and standalone zilore-cli.',
      'dl.ent.btn': 'All Release Files',

      'verify.title': 'Verify File Authenticity (SHA-256 in PowerShell)',
      'verify.date.default': 'Source: GitHub Releases',
      'verify.date.prefix': 'Published: ',
      'verify.copy': 'Copy',
      'verify.copied': 'Copied',
      'verify.selectHint': 'Selected (Ctrl+C)',
      'verify.sums': 'Compare with SHA256SUMS.txt on GitHub',
      'verify.notes': 'What is new in v1.0.0',
      'verify.docs': 'Guides (RU / EN)',

      'faq.kicker': 'FAQ',
      'faq.title': 'Quick answers',
      'q1.q': 'How is Zilore Connect different from PuTTY, WinSCP, and Electron clients?',
      'q1.a': 'You no longer need three separate tools or hundreds of megabytes of RAM for an embedded browser. Zilore Connect combines a fast native terminal, dual-pane SFTP, editor, archiver, and Linux monitor in one Windows 11 workspace.',
      'q2.q': 'Why might Windows SmartScreen show a prompt on first launch?',
      'q2.a': 'SmartScreen evaluates new apps by download history until reputation builds up. You can always verify the SHA-256 checksum against the official GitHub Release before running.',
      'q3.q': 'Can I back up and move all servers, passwords, and keys to another PC?',
      'q3.a': 'Yes. In Settings → Servers or via right-click on the server list, choose "Backup all servers (.zilorevault)" to export a single AES-256 encrypted file protected by your master password.',
      'q4.q': 'Does it work completely offline in air-gapped networks?',
      'q4.a': 'Completely. Zilore Connect requires no cloud account, runs fully offline, supports self-hosted TeamVault, and integrates with Windows Group Policy.',
      'q5.q': 'Where should I report bugs or request features?',
      'q5.a': 'Open an issue on GitHub Issues or email support@zilore.app. The app also includes a 1-click sanitized diagnostic report that strips passwords and private IP addresses.',

      'ny.card.title': 'Happy New Year 2027!',
      'ny.card.title.arrived': 'Welcome to 2027!',
      'ny.card.desc': 'Wishing you rock-solid uptime, smooth deployments, and peaceful holidays with zero midnight alerts.',
      'ny.cd.d': 'd',
      'ny.cd.h': 'h',
      'ny.cd.m': 'm',
      'ny.cd.s': 's',
      'ny.gift.btn': 'Open New Year Wish',
      'ny.gift.next': 'Another Wish',
      'sup.title': 'Documentation & Help',
      'sup.desc': 'Need a quick setup tip or have an idea for the next release? We are always glad to help.',
      'sup.guide': 'User Guide',
      'sup.keys': 'Keyboard Shortcuts',
      'sup.issues': 'Report an Issue (GitHub)',

      'footer.ny': 'Happy New Year 2027!',
      'footer.releases': 'Releases',
      'footer.privacy': 'Privacy',
      'footer.home': 'Home',

      'privacy.h1': 'Privacy & Security',
      'privacy.lead': 'Short and straightforward: how connect.zilore.app and the Zilore Connect desktop application handle your data.',
      'privacy.h2.1': '1. connect.zilore.app Website',
      'privacy.s1.1': 'Zero trackers or ads: this site uses no Google Analytics, advertising pixels, or external font/script CDNs.',
      'privacy.s1.2': 'Zero tracking cookies: no tracking cookies are set. Your selected theme, language, and festive mode are stored locally in your browser.',
      'privacy.s1.3': 'Hosting: static assets are served over HTTPS via GitHub Pages. The only optional request fetches the latest release metadata from the official GitHub API.',
      'privacy.h2.2': '2. Zilore Connect Desktop Application',
      'privacy.s2.1': 'Local-first storage: all server profiles, passwords, and private keys remain strictly on your machine protected by Windows security (or your master password inside an AES-256 .zilorevault archive).',
      'privacy.s2.2': 'Zero background telemetry: the app never collects usage analytics, server addresses, or terminal commands.',
      'privacy.s2.3': 'Optional update checks: update checks query only the official GitHub Releases repository and verify SHA-256 checksums and signatures before launch.',
      'privacy.h2.3': '3. Report a Vulnerability',
      'privacy.s3.1': 'If you discover a security issue in the application or website, contact support@zilore.app or see security.txt.',

      'e404.title': 'Page Not Found',
      'e404.desc': 'The link may be outdated or mistyped.',
      'e404.home': 'Return to connect.zilore.app',
      'e404.dl': 'Download on GitHub',

      'aria.theme.toLight': 'Switch to light theme',
      'aria.theme.toDark': 'Switch to dark theme',
      'aria.lang.switch': 'Переключить язык на русский',
      'aria.festive.off': 'Disable New Year decorations',
      'aria.festive.on': 'Enable New Year decorations',
      'aria.top': 'Back to top',
      'aria.lb.prev': 'Previous screenshot',
      'aria.lb.next': 'Next screenshot',
      'aria.lb.close': 'Close viewer'
    }
  };

  var GALLERY_SHOTS = [
    { src: 'assets/screenshots/01-main-explorer.webp', w: 1585, h: 914, key: 'g1', cat: 'workspace' },
    { src: 'assets/screenshots/02-security-center.webp', w: 1207, h: 763, key: 'g2', cat: 'security' },
    { src: 'assets/screenshots/03-enterprise-plugins.webp', w: 1037, h: 701, key: 'g3', cat: 'security' },
    { src: 'assets/screenshots/04-live-editor.webp', w: 1026, h: 672, key: 'g4', cat: 'workspace' },
    { src: 'assets/screenshots/05-cloud-bridge.webp', w: 1163, h: 691, key: 'g5', cat: 'network' },
    { src: 'assets/screenshots/06-server-backup.webp', w: 1144, h: 732, key: 'g6', cat: 'network' },
    { src: 'assets/screenshots/07-network-diagnostics.webp', w: 1065, h: 731, key: 'g7', cat: 'network' },
    { src: 'assets/screenshots/08-settings-themes.webp', w: 1243, h: 781, key: 'g8', cat: 'workspace' },
    { src: 'assets/screenshots/09-dns-antidpi.webp', w: 1246, h: 781, key: 'g9', cat: 'security' },
    { src: 'assets/screenshots/10-command-palette.webp', w: 687, h: 552, key: 'g10', cat: 'workspace' }
  ];

  var state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'ru',
    version: 'v1.0.0',
    setupFile: 'ZiloreConnect_Setup_v1.0.0_win-x64.exe',
    publishedAt: '',
    giftIndex: -1
  };

  var lightboxState = {
    index: 0,
    lastTrigger: null,
    touchStartX: 0,
    touchStartY: 0
  };

  function safeStorageGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeStorageSet(storage, key, val) {
    try { storage.setItem(key, val); } catch (e) { /* ignore private mode */ }
  }

  function getEffectiveTheme() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
  }

  function isFestiveActive() {
    return document.documentElement.getAttribute('data-festive') !== 'off';
  }

  function syncThemeControls() {
    var theme = getEffectiveTheme();
    var dict = I18N[state.lang] || I18N.ru;
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      var lbl = theme === 'dark' ? dict['aria.theme.toLight'] : dict['aria.theme.toDark'];
      btn.setAttribute('aria-label', lbl);
      btn.setAttribute('title', lbl);
    }
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var color = theme === 'light' ? '#f3f4f6' : '#202020';
    for (var i = 0; i < metas.length; i++) {
      if (!metas[i].getAttribute('media')) {
        metas[i].setAttribute('content', color);
      }
    }
  }

  function syncFestiveControl() {
    var active = isFestiveActive();
    var dict = I18N[state.lang] || I18N.ru;
    var btn = document.getElementById('festive-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      var label = active ? dict['aria.festive.off'] : dict['aria.festive.on'];
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  function applyTheme(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    document.documentElement.setAttribute('data-theme', theme);
    safeStorageSet(window.localStorage, 'zc_theme', theme);
    syncThemeControls();
  }

  function applyFestive(enabled) {
    var val = enabled ? 'on' : 'off';
    document.documentElement.setAttribute('data-festive', val);
    safeStorageSet(window.localStorage, 'zc_festive', val);
    syncFestiveControl();
  }

  function updateReleaseDateText() {
    var el = document.querySelector('[data-release-date]');
    if (!el) return;
    var dict = I18N[state.lang] || I18N.ru;
    el.textContent = state.publishedAt
      ? dict['verify.date.prefix'] + state.publishedAt
      : dict['verify.date.default'];
  }

  function syncLocalizedLinksAndMedia(dict) {
    var links = DOC_LINKS[state.lang] || DOC_LINKS.ru;
    var guideEl = document.getElementById('doc-guide-link');
    var keysEl = document.getElementById('doc-keys-link');
    if (guideEl) guideEl.setAttribute('href', links.guide);
    if (keysEl) keysEl.setAttribute('href', links.keys);

    var triggers = document.querySelectorAll('[data-shot-key]');
    for (var i = 0; i < triggers.length; i++) {
      var sk = triggers[i].getAttribute('data-shot-key');
      var title = sk && dict[sk + '.title'] ? dict[sk + '.title'] : '';
      if (title) {
        triggers[i].setAttribute('aria-label', title);
        var img = triggers[i].querySelector('img');
        if (img) img.setAttribute('alt', title);
      }
    }

    var topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      topBtn.setAttribute('aria-label', dict['aria.top']);
      topBtn.setAttribute('title', dict['aria.top']);
    }

    if (state.giftIndex >= 0) {
      var wishBox = document.getElementById('gift-wish-box');
      var wishes = GIFT_WISHES[state.lang] || GIFT_WISHES.ru;
      if (wishBox && !wishBox.hidden && wishes[state.giftIndex]) {
        wishBox.textContent = wishes[state.giftIndex];
      }
      var giftBtnLbl = document.querySelector('#open-gift-btn span');
      if (giftBtnLbl) giftBtnLbl.textContent = dict['ny.gift.next'];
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
    syncFestiveControl();
    syncLocalizedLinksAndMedia(dict);
    var openDlg = document.getElementById('lightbox');
    if (openDlg && openDlg.open) renderLightboxSlide();
  }

  /* Strict URL normalizer & allowlist check (immune to ../ path traversal & spoofed hosts) */
  function normalizeSafeReleaseUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || rawUrl.length > 512) return '';
    try {
      var parsed = new window.URL(rawUrl);
      if (parsed.protocol !== 'https:') return '';
      if (parsed.hostname.toLowerCase() !== ALLOWED_RELEASE_HOST) return '';
      if (parsed.username || parsed.password) return '';
      if (parsed.pathname.indexOf(ALLOWED_RELEASE_PATH_PREFIX) !== 0) return '';
      return parsed.href;
    } catch (e) {
      return '';
    }
  }

  function formatMb(bytes) {
    if (typeof bytes !== 'number' || !isFinite(bytes) || bytes <= 0 || bytes > 4 * 1024 * 1024 * 1024) return '';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function sanitizeAssetEntry(item) {
    if (!item || typeof item !== 'object') return null;
    var safeUrl = normalizeSafeReleaseUrl(item.url);
    if (!safeUrl) return null;
    var safeName = typeof item.name === 'string' && FILENAME_REGEX.test(item.name) ? item.name : '';
    var safeSize = typeof item.sizeText === 'string' && SIZETEXT_REGEX.test(item.sizeText) ? item.sizeText : '';
    return { name: safeName, url: safeUrl, sizeText: safeSize };
  }

  function sanitizeReleasePayload(raw) {
    if (!raw || typeof raw !== 'object') return null;
    if (typeof raw.tag !== 'string' || !VERSION_REGEX.test(raw.tag)) return null;
    var safeDate = typeof raw.publishedAt === 'string' && ISO_DATE_REGEX.test(raw.publishedAt) ? raw.publishedAt : '';
    var safeSums = normalizeSafeReleaseUrl(raw.sumsUrl);
    return {
      tag: raw.tag,
      publishedAt: safeDate,
      setup: sanitizeAssetEntry(raw.setup),
      portable: sanitizeAssetEntry(raw.portable),
      msi: sanitizeAssetEntry(raw.msi),
      sumsUrl: safeSums || null
    };
  }

  function applyReleaseData(rawData) {
    var data = sanitizeReleasePayload(rawData);
    if (!data) return;

    state.version = data.tag.charAt(0).toLowerCase() === 'v' ? data.tag : 'v' + data.tag;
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

    if (data.setup) {
      var setupLink = document.querySelector('[data-release-asset="setup"]');
      var heroLink = document.querySelector('[data-release-primary]');
      if (setupLink) setupLink.setAttribute('href', data.setup.url);
      if (heroLink) heroLink.setAttribute('href', data.setup.url);
      var setupMeta = document.querySelector('[data-release-meta="setup"]');
      if (setupMeta && data.setup.sizeText) {
        setupMeta.textContent = 'Windows x64 · ' + data.setup.sizeText;
      }
      if (data.setup.name) {
        state.setupFile = data.setup.name;
        var cmdEl = document.getElementById('sha-cmd');
        if (cmdEl) {
          cmdEl.textContent = 'Get-FileHash .\\' + state.setupFile + ' -Algorithm SHA256';
        }
      }
    }

    if (data.portable) {
      var portLink = document.querySelector('[data-release-asset="portable"]');
      if (portLink) portLink.setAttribute('href', data.portable.url);
      var portMeta = document.querySelector('[data-release-meta="portable"]');
      if (portMeta && data.portable.sizeText) {
        portMeta.textContent = 'Windows x64 · ' + data.portable.sizeText;
      }
    }

    if (data.msi) {
      var msiMeta = document.querySelector('[data-release-meta="msi"]');
      if (msiMeta && data.msi.sizeText) {
        msiMeta.textContent = 'MSI ' + data.msi.sizeText + ' · GPO · CLI';
      }
    }

    if (data.sumsUrl) {
      var sumsLink = document.querySelector('[data-release-sums]');
      if (sumsLink) sumsLink.setAttribute('href', data.sumsUrl);
    }
  }

  function parseGitHubRelease(raw) {
    if (!raw || typeof raw !== 'object' || typeof raw.tag_name !== 'string') return null;
    if (!VERSION_REGEX.test(raw.tag_name)) return null;

    var pubDate = typeof raw.published_at === 'string' && raw.published_at.length >= 10 ? raw.published_at.slice(0, 10) : '';
    var out = {
      tag: raw.tag_name,
      publishedAt: ISO_DATE_REGEX.test(pubDate) ? pubDate : '',
      setup: null,
      portable: null,
      msi: null,
      sumsUrl: null
    };

    var assets = Array.isArray(raw.assets) ? raw.assets : [];
    for (var i = 0; i < assets.length; i++) {
      var a = assets[i];
      if (!a || typeof a.name !== 'string') continue;
      var safeUrl = normalizeSafeReleaseUrl(a.browser_download_url);
      if (!safeUrl) continue;
      var lower = a.name.toLowerCase();
      var entry = {
        name: FILENAME_REGEX.test(a.name) ? a.name : '',
        url: safeUrl,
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
    return sanitizeReleasePayload(out);
  }

  function loadLatestRelease() {
    if (!document.querySelector('[data-release-asset="setup"]')) return;
    var cachedRaw = safeStorageGet(window.sessionStorage, RELEASE_CACHE_KEY);
    if (cachedRaw) {
      try {
        var cached = JSON.parse(cachedRaw);
        if (cached && typeof cached.ts === 'number' && (Date.now() - cached.ts) < RELEASE_CACHE_TTL_MS && cached.payload) {
          var safeCached = sanitizeReleasePayload(cached.payload);
          if (safeCached) {
            applyReleaseData(safeCached);
            return;
          }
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

  function selectElementText(el) {
    try {
      if (window.getSelection && document.createRange) {
        var range = document.createRange();
        range.selectNodeContents(el);
        var sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    } catch (e) { /* selection unsupported */ }
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll('[data-copy-target]');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-copy-target');
          var target = targetId ? document.getElementById(targetId) : null;
          var text = target ? target.textContent : '';
          if (!text || !target) return;

          var showFeedback = function (key) {
            var dict = I18N[state.lang] || I18N.ru;
            var lbl = btn.querySelector('[data-copy-label]');
            btn.classList.add('is-copied');
            if (lbl) lbl.textContent = dict[key];
            window.setTimeout(function () {
              btn.classList.remove('is-copied');
              var curDict = I18N[state.lang] || I18N.ru;
              if (lbl) lbl.textContent = curDict['verify.copy'];
            }, 2200);
          };

          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text)
              .then(function () { showFeedback('verify.copied'); })
              .catch(function () {
                selectElementText(target);
                showFeedback('verify.selectHint');
              });
          } else {
            selectElementText(target);
            showFeedback('verify.selectHint');
          }
        });
      })(buttons[i]);
    }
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

  function initGalleryFilters() {
    var grid = document.getElementById('gallery-grid');
    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    if (!grid || !filterBtns.length) return;
    var cards = grid.querySelectorAll('.gallery-card');

    function applyFilter(cat) {
      grid.classList.toggle('is-filtered', cat !== 'all');
      for (var i = 0; i < cards.length; i++) {
        var cardCat = cards[i].getAttribute('data-category');
        var visible = cat === 'all' || cardCat === cat;
        cards[i].classList.toggle('is-hidden', !visible);
      }
      for (var b = 0; b < filterBtns.length; b++) {
        var bCat = filterBtns[b].getAttribute('data-gallery-filter');
        filterBtns[b].setAttribute('aria-pressed', bCat === cat ? 'true' : 'false');
      }
    }

    for (var i = 0; i < filterBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(btn.getAttribute('data-gallery-filter') || 'all');
        });
      })(filterBtns[i]);
    }
  }

  function initNewYearCountdownAndGift() {
    var cdWrap = document.getElementById('ny-countdown');
    var dEl = document.getElementById('cd-days');
    var hEl = document.getElementById('cd-hours');
    var mEl = document.getElementById('cd-mins');
    var sEl = document.getElementById('cd-secs');

    if (cdWrap && dEl && hEl && mEl && sEl) {
      var targetMs = new Date(2027, 0, 1, 0, 0, 0).getTime();
      var pad2 = function (v) { return v < 10 ? '0' + v : String(v); };

      var tick = function () {
        var diff = targetMs - Date.now();
        if (diff <= 0) {
          cdWrap.hidden = true;
          var titleEl = document.querySelector('#holiday-2027 h3');
          if (titleEl) {
            titleEl.setAttribute('data-i18n', 'ny.card.title.arrived');
            var dict = I18N[state.lang] || I18N.ru;
            titleEl.textContent = dict['ny.card.title.arrived'];
          }
          return false;
        }
        var totalSec = Math.floor(diff / 1000);
        dEl.textContent = String(Math.floor(totalSec / 86400));
        hEl.textContent = pad2(Math.floor((totalSec % 86400) / 3600));
        mEl.textContent = pad2(Math.floor((totalSec % 3600) / 60));
        sEl.textContent = pad2(totalSec % 60);
        return true;
      };

      if (tick()) {
        var cdTimer = window.setInterval(function () {
          if (!document.hidden && !tick()) {
            window.clearInterval(cdTimer);
          }
        }, 1000);
      }
    }

    var giftBtn = document.getElementById('open-gift-btn');
    var wishBox = document.getElementById('gift-wish-box');
    var burstHost = document.getElementById('gift-burst-host');
    if (giftBtn && wishBox) {
      giftBtn.addEventListener('click', function () {
        var wishes = GIFT_WISHES[state.lang] || GIFT_WISHES.ru;
        state.giftIndex = (state.giftIndex + 1) % wishes.length;
        wishBox.textContent = wishes[state.giftIndex];
        wishBox.hidden = false;

        var dict = I18N[state.lang] || I18N.ru;
        var lbl = giftBtn.querySelector('span');
        if (lbl) lbl.textContent = dict['ny.gift.next'];

        if (burstHost && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          while (burstHost.firstChild) burstHost.removeChild(burstHost.firstChild);
          for (var p = 1; p <= 16; p++) {
            var sp = document.createElement('span');
            sp.className = 'gift-spark gift-spark-' + p;
            burstHost.appendChild(sp);
          }
          window.setTimeout(function () {
            while (burstHost.firstChild) burstHost.removeChild(burstHost.firstChild);
          }, 950);
        }
      });
    }
  }

  function initScrollSpyAndBackToTop() {
    var topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      var syncTopBtn = function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 420);
      };
      window.addEventListener('scroll', syncTopBtn, { passive: true });
      syncTopBtn();
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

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
    }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });

    for (var t = 0; t < targets.length; t++) {
      observer.observe(targets[t]);
    }
  }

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
      document.body.classList.add('is-modal-open');
      if (typeof dlg.showModal === 'function') {
        if (!dlg.open) dlg.showModal();
      } else {
        dlg.classList.add('is-fallback-open');
        dlg.setAttribute('open', '');
      }
      var closeBtn = document.getElementById('lightbox-close');
      if (closeBtn) closeBtn.focus();
    }

    function restoreFocusAndScroll() {
      document.body.classList.remove('is-modal-open');
      dlg.classList.remove('is-fallback-open');
      if (lightboxState.lastTrigger && typeof lightboxState.lastTrigger.focus === 'function') {
        lightboxState.lastTrigger.focus();
      }
    }

    function closeLightbox() {
      if (typeof dlg.close === 'function' && dlg.open) {
        dlg.close();
      } else {
        dlg.removeAttribute('open');
        restoreFocusAndScroll();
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
      else if (ev.key === 'Escape' && dlg.classList.contains('is-fallback-open')) {
        ev.preventDefault();
        closeLightbox();
      }
    });

    var stage = document.getElementById('lightbox-stage');
    if (stage) {
      stage.addEventListener('touchstart', function (ev) {
        if (ev.changedTouches && ev.changedTouches.length === 1) {
          lightboxState.touchStartX = ev.changedTouches[0].clientX;
          lightboxState.touchStartY = ev.changedTouches[0].clientY;
        }
      }, { passive: true });
      stage.addEventListener('touchend', function (ev) {
        if (!ev.changedTouches || ev.changedTouches.length !== 1) return;
        var dx = ev.changedTouches[0].clientX - lightboxState.touchStartX;
        var dy = ev.changedTouches[0].clientY - lightboxState.touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          step(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    dlg.addEventListener('close', restoreFocusAndScroll);
  }

  function initVisibilityPause() {
    var syncHidden = function () {
      document.documentElement.setAttribute('data-tab-hidden', document.hidden ? 'true' : 'false');
    };
    document.addEventListener('visibilitychange', syncHidden);
    syncHidden();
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

    var festiveBtn = document.getElementById('festive-toggle');
    if (festiveBtn) {
      festiveBtn.addEventListener('click', function () {
        applyFestive(!isFestiveActive());
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initVisibilityPause();
    initControls();
    applyLanguage(state.lang);
    initCopyButtons();
    initShowcaseAccessibility();
    initGalleryFilters();
    initNewYearCountdownAndGift();
    initScrollSpyAndBackToTop();
    initLightbox();
    loadLatestRelease();
  });
})();
