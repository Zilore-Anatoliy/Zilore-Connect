'use strict';
(function () {
  var REPO_OWNER = 'Zilore-Anatoliy';
  var REPO_NAME = 'Zilore-Connect';
  var ALLOWED_RELEASE_HOST = 'github.com';
  var ALLOWED_RELEASE_PATH_PREFIX = '/' + REPO_OWNER + '/' + REPO_NAME + '/releases/';
  var LOCAL_RELEASE_URL = 'release-info.json';
  var RELEASE_CACHE_KEY = 'zc_release_cache_v2';
  var RELEASE_CACHE_TTL_MS = 15 * 60 * 1000;
  var VERSION_REGEX = /^[vV]?\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
  var FILENAME_REGEX = /^[A-Za-z0-9._-]{3,120}$/;
  var SIZETEXT_REGEX = /^\d+(?:\.\d)? MB$/;
  var ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

  var DOC_LINKS = {
    ru: {
      guide: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/USER_GUIDE_RU.md',
      admin: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/ADMIN_GUIDE_RU.md',
      keys: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/KEYBOARD_SHORTCUTS_RU.md'
    },
    en: {
      guide: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/USER_GUIDE_EN.md',
      admin: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/ADMIN_GUIDE_EN.md',
      keys: 'https://github.com/Zilore-Anatoliy/Zilore-Connect/blob/main/docs/KEYBOARD_SHORTCUTS_EN.md'
    }
  };


  var GIFT_WISHES = {
    ru: [
      'С наступающим Новым годом! Совет: нажмите Ctrl+K в Zilore Connect, чтобы за секунду найти любой сервер, сниппет или инструмент.',
      'Пусть аптайм держится на 99.99%! Совет: при подключении к OpenSSH проверьте зелёный значок PQC в нижней строке.',
      'Ни одного потерянного конфига! Совет: сохраните все серверы с паролями и ключами в один зашифрованный файл .zilorevault.',
      'Спокойных дежурств и быстрых релизов! Совет: включите предпросмотр (Dry-Run) в Центре безопасности перед запуском команды.',
      'Счастливых праздников! Совет: кнопка с булавкой (Pin) закрепляет консоль, монитор, VNC, RDP или редактор поверх всех окон Windows.'
    ],
    en: [
      'Happy New Year! Tip: press Ctrl+K in Zilore Connect to jump straight to any server, snippet, or tool in one second.',
      'Wishing you 99.99% uptime! Tip: look for the green PQC badge in the status bar confirming post-quantum SSH encryption.',
      'Zero lost configs! Tip: back up all servers, passwords, and keys into one AES-256 .zilorevault file in a single click.',
      'Smooth deployments and quiet nights! Tip: toggle Dry-Run preview in the Linux Security Center to inspect commands safely.',
      'Happy Holidays! Tip: use the Pin button in Terminal, Monitor, Editor, VNC, or RDP to keep critical windows always on top.'
    ]
  };

  var I18N = {
    ru: {
      'meta.home.title': 'Zilore Connect — Корпоративная рабочая станция SSH, SFTP и DevOps для Windows',
      'meta.home.desc': 'Нативный клиент SSH с постквантовой защитой, двухпанельный SFTP, мониторинг Linux, аудит безопасности и 15 модулей для системных администраторов на Windows 10/11.',
      'meta.docs.title': 'Документация и горячие клавиши — Zilore Connect',
      'meta.docs.desc': 'Быстрый старт, ключевые сценарии администрирования, резервный перенос профилей и справочник горячих клавиш Zilore Connect v1.0.0.',
      'meta.security.title': 'Центр безопасности — Zilore Connect',
      'meta.security.desc': 'Архитектура защиты Zilore Connect: постквантовый SSH (PQC), локальное шифрование паролей и бэкапов, песочница плагинов и проверка SHA-256.',
      'meta.changelog.title': 'История релизов — Zilore Connect',
      'meta.changelog.desc': 'Что нового в Zilore Connect v1.0.0: нативный GPU-терминал, постквантовый SSH, двухпанельный SFTP, Центр безопасности Linux и 15 модулей.',
      'meta.privacy.title': 'Приватность и безопасность — Zilore Connect',
      'meta.privacy.desc': 'Политика приватности сайта connect.zilore.app и приложения Zilore Connect: ноль телеметрии, ноль трекеров, локальное шифрование.',
      'meta.terms.title': 'Лицензионное соглашение (EULA) — Zilore Connect',
      'meta.terms.desc': 'Условия использования программного обеспечения Zilore Connect для личной и корпоративной работы.',
      'meta.notfound.title': '404 — Страница не найдена · Zilore Connect',
      'meta.notfound.desc': 'Запрошенная страница на connect.zilore.app не найдена.',

      'skip': 'Перейти к основному содержанию',
      'nav.features': 'Возможности',
      'nav.screenshots': 'Скриншоты',
      'nav.docs': 'Документация',
      'nav.security': 'Безопасность',
      'nav.changelog': 'Релизы',
      'nav.download': 'Скачать',
      'nav.cta': 'Скачать',

      'hero.eyebrow': 'Windows 10 / 11 · Постквантовый SSH',
      'hero.title': 'Единая рабочая станция SSH, SFTP и DevOps',
      'hero.lead': 'Быстрая нативная программа для управления серверами без тяжести Electron. Терминал, двухпанельный SFTP, живой мониторинг, проверка безопасности Linux и встроенный редактор — в одном чистом окне.',
      'hero.download': 'Скачать Zilore Connect',
      'hero.docs': 'Документация',
      'hero.fact1': 'Мгновенный запуск без браузерного движка',
      'hero.fact2': 'Ноль телеметрии и облачных аккаунтов',
      'hero.fact3': 'Русский и английский интерфейс',
      'hero.status': 'Нативный интерфейс · 10 живых скриншотов',
      'hero.status.right': '15 модулей · Офлайн-готовность',

      'tab.terminal': 'Проводник и SFTP',
      'tab.security': 'Безопасность',
      'tab.plugins': 'Модули и облака',
      'tab.editor': 'Редактор',

      'phil.kicker': 'Философия продукта',
      'phil.title': 'Создано для людей и системных администраторов',
      'phil.lead': 'Zilore Connect разрабатывается в первую очередь ради живого удобства в ежедневной работе с серверами — без навязанных подписок, лишних кликов и перегруженных интерфейсов. Каждый инструмент доводится до того состояния, которым комфортно пользоваться самому каждый день.',
      'phil.p1.title': 'Удобство в каждой детали',
      'phil.p1.desc': 'Одинаковая логика окон, понятные горячие клавиши, поиск команд по Ctrl+K, закрепление нужных окон поверх экрана и спокойный дизайн без визуального шума.',
      'phil.p2.title': 'Экономия времени и ресурсов ПК',
      'phil.p2.desc': 'Никакого встроенного браузера на сотни мегабайт RAM. Программа открывается мгновенно, стабильно держит сессию при слабом интернете и работает полностью офлайн.',
      'phil.p3.title': 'Уважение к приватности',
      'phil.p3.desc': 'Адреса серверов, пароли и SSH-ключи остаются исключительно на вашем компьютере. Никакой обязательной регистрации и ноль фоновой телеметрии.',

      'features.kicker': 'Что внутри',
      'features.title': 'Всё нужное для серверов — в одном рабочем пространстве',
      'features.desc': 'Zilore Connect заменяет связку из терминала, SFTP-клиента, редактора конфигов и утилит мониторинга одним быстрым и понятным приложением.',
      'f1.title': 'Быстрый нативный терминал',
      'f1.desc': 'Плавная отрисовка шрифтов без нагрузки встроенного браузера. Чёткая работа htop, vim и tmux, выносное окно, локальная консоль и быстрый отклик даже при слабом интернете.',
      'f1.tag': 'SSH · Локальная консоль · Авто-переподключение',
      'f2.title': 'Двухпанельный SFTP и диск Windows',
      'f2.desc': 'Подключение сервера как буквы диска Windows (Z:–N:) через встроенный WebDAV без драйверов или опциональный WinFsp, закрепление на постоянно, Drag-Out в Проводник, прямой FXP и откат на SCP.',
      'f2.tag': 'Диск Z: · Drag-Out · Direct FXP · SCP',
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
      'sec.more': 'Подробнее в Центре безопасности',
      's1.title': 'Постквантовое шифрование SSH (PQC)',
      's1.desc': 'На современных серверах OpenSSH автоматически включается гибридный постквантовый обмен ключами (mlkem768x25519) с индикатором PQC в нижней строке и строгой защитой от подмены сервера.',
      's2.title': 'Зашифрованное хранилище и бэкап серверов',
      's2.desc': 'Данные на ПК защищены средствами Windows. В любой момент все серверы с логинами, паролями и ключами можно сохранить в один зашифрованный файл .zilorevault (AES-256) или открыть базу KeePass.',
      's3.title': 'Изолированная защита расширений',
      's3.desc': 'Подключаемые модули работают в отдельной песочнице с ограниченными правами, контролем памяти и проверкой цифровой подписи — расширение не может вмешаться в основную программу.',
      's4.title': 'Проверка подлинности и ноль телеметрии',
      's4.desc': 'Каждый выпуск публикуется с контрольными суммами SHA-256 и публичным сертификатом издателя для GPO. Встроенное обновление сверяет подпись и хеш до запуска — ноль телеметрии.',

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
      'dl.ent.desc': 'Корпоративный пакет MSI с политиками GPO, публичный сертификат издателя (.cer), 15 модулей и утилита zilore-cli.',
      'dl.ent.btn': 'Все файлы релиза',

      'verify.title': 'Проверка подлинности файла (SHA-256 в PowerShell)',
      'verify.date.default': 'Источник: GitHub Releases',
      'verify.date.prefix': 'Опубликован: ',
      'verify.copy': 'Копировать',
      'verify.copied': 'Скопировано',
      'verify.selectHint': 'Выделено (Ctrl+C)',
      'verify.sums': 'Сверить с SHA256SUMS.txt на GitHub',
      'verify.cert': 'Публичный сертификат (.cer для GPO)',
      'verify.notes': 'Что нового в v1.0.0',
      'verify.docs': 'Документация и клавиши',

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

      'sup.title': 'Документация и поддержка',
      'sup.desc': 'Руководства, горячие клавиши, политика безопасности и прямая связь с разработчиком.',
      'sup.guide': 'Руководство пользователя',
      'sup.keys': 'Горячие клавиши',
      'sup.issues': 'Сообщить о проблеме (GitHub)',

      'docs.kicker': 'Документация',
      'docs.h1': 'Руководство пользователя и горячие клавиши',
      'docs.lead': 'Всё, что нужно для комфортного старта за 2 минуты и быстрой ежедневной работы с серверами. Полные руководства также встроены в саму программу по клавишам F1 и Shift+F1.',
      'docs.start.title': 'Быстрый старт за 3 шага',
      'docs.s1.t': 'Установите или распакуйте',
      'docs.s1.d': 'Запустите Setup.exe или распакуйте Portable ZIP в любую папку. Дополнительные компоненты .NET 10 уже включены в дистрибутив.',
      'docs.s2.t': 'Добавьте сервер и ключи',
      'docs.s2.d': 'Откройте «Настройки → Серверы» (Ctrl+,), укажите адрес, логин и SSH-ключ или пароль. Поддерживаются ProxyJump и Windows SSH-Agent.',
      'docs.s3.t': 'Управляйте в одном окне',
      'docs.s3.d': 'Передавайте файлы в двухпанельном SFTP, подключайте сервер как сетевой диск Windows (Z:–N:), открывайте консоль, монитор или Центр безопасности Linux в одном окне.',
      'docs.keys.title': 'Основные горячие клавиши',
      'docs.keys.desc': 'Большинство действий в Zilore Connect выполняется без отрыва рук от клавиатуры.',
      'docs.col.key': 'Сочетание',
      'docs.col.act': 'Действие',
      'docs.k1': 'Командная палитра — мгновенный поиск серверов, сниппетов и инструментов',
      'docs.k2': 'Перейти к адресной строке активной панели проводника (Windows / SFTP)',
      'docs.k3': 'Открыть Центр управления и настроек (работает без блокировки главного окна)',
      'docs.k4': 'Показать или скрыть скрытые файлы (.dot) в обеих панелях',
      'docs.k5': 'Групповое переименование файлов (Multi-Rename)',
      'docs.k6': 'Быстрая передача выбранных файлов между ПК и сервером',
      'docs.k7': 'Открыть встроенное офлайн-руководство / полный справочник клавиш',
      'docs.corp.title': 'Перенос профилей и корпоративное развёртывание',
      'docs.c1': 'Бэкап всех серверов: в разделе «Настройки → Серверы» или по правому клику на списке серверов выберите «Бэкап» — создаётся один зашифрованный файл .zilorevault (AES-256) со всеми адресами, логинами, паролями и ключами.',
      'docs.c2': 'Для корпоративных сетей: MSI-пакет, шаблоны GPO (ADMX/ADML), публичный сертификат ZiloreConnect_Publisher.cer, консольная утилита zilore-cli и сервер секретов Zilore TeamVault.',
      'docs.c3': 'Полные текстовые руководства также доступны в репозитории GitHub для офлайн-чтения и печати.',
      'docs.btn.user': 'Полное руководство (Markdown)',
      'docs.btn.admin': 'Руководство администратора (GPO / MSI)',
      'docs.btn.keys': 'Все горячие клавиши',

      'secp.kicker': 'Центр доверия и безопасности',
      'secp.h1': 'Архитектура защиты и проверка подлинности',
      'secp.lead': 'Zilore Connect спроектирован по принципу «сначала безопасность и локальный контроль»: ваши ключи не покидают устройство, а каждый релиз проверяется криптографически.',
      'secp.verify.h2': 'Как проверить целостность скачанного дистрибутива',
      'secp.verify.p': 'Перед установкой вычислите хеш SHA-256 в PowerShell и сравните полученную строку с официальным файлом SHA256SUMS.txt в GitHub Releases:',
      'secp.report.h2': 'Ответственное раскрытие уязвимостей',
      'secp.report.p': 'Если вы обнаружили проблему безопасности в настольном приложении или на сайте connect.zilore.app, сообщите нам конфиденциально до публичного раскрытия:',
      'secp.r1': 'Прямой адрес: support@zilore.app (укажите [SECURITY] в теме письма).',
      'secp.r2': 'Первичное подтверждение получения обращения — в течение 48 часов.',
      'secp.r3': 'Поддерживаемые версии: ветка 1.0.x (актуальный выпуск).',

      'chg.kicker': 'История версий',
      'chg.h1': 'Релизы Zilore Connect',
      'chg.lead': 'Ключевые улучшения каждого стабильного выпуска, состав дистрибутива и прямые ссылки на официальные сборки.',
      'chg.v100.title': 'Zilore Connect v1.0.0 — Стабильный выпуск',
      'chg.v100.date': 'Декабрь 2026',
      'chg.v100.mods': '15 модулей',
      'chg.s1.h': 'Терминал и устойчивость на слабом интернете',
      'chg.s1.1': 'Нативный GPU-рендеринг терминала с чёткими шрифтами, поддержкой HiDPI и нулевым расходом памяти встроенного браузера.',
      'chg.s1.2': 'Предиктивный локальный ввод при высокой задержке сети, мгновенная проверка канала при смене Wi-Fi/VPN и авто-подхват сессий tmux.',
      'chg.s1.3': 'Выносное окно терминала с закреплением поверх окон (Pin), локальная консоль и распознавание QR-кодов.',
      'chg.s2.h': 'Двухпанельный SFTP, редактор и архиватор',
      'chg.s2.1': 'Монтирование SFTP как буквы диска Windows (Z:–N:) через встроенный WebDAV (Keep-Alive, 3-уровневый кэш, выделенный пул каналов) или опциональный WinFsp, закрепление дисков на постоянно.',
      'chg.s2.2': 'Вытаскивание файлов мышью (Drag-Out) в Проводник Windows, прямой FXP-перенос «Сервер → Сервер» и автоматический откат на SCP + Shell.',
      'chg.s2.3': 'Многовкладочный редактор конфигов по SFTP (.bak), встроенный архиватор (ZIP, 7z, tar.zst), сравнение папок и проверка хешей по 8 алгоритмам (HashTab).',
      'chg.s3.h': 'Мониторинг, безопасность Linux и бэкап серверов',
      'chg.s3.1': 'Монитор сервера в реальном времени: CPU, RAM, диски, сеть, Docker/Podman, systemd, Cron и UFW.',
      'chg.s3.2': 'Центр безопасности Linux: 100-балльная оценка, полноширинный поиск, предпросмотр Dry-Run и исправления в 1 клик.',
      'chg.s3.3': 'Бэкап и восстановление всех серверов с паролями и ключами в один зашифрованный файл .zilorevault (AES-256).',
      'chg.s3.4': 'Обновлённые окна VNC Viewer, RDP-клиента и NetOps-консоли в едином стиле Windows 11 Fluent, а также немодальный Центр настроек.',
      'chg.btn.dl': 'Скачать v1.0.0 на GitHub',
      'chg.btn.verify': 'Варианты установки и SHA-256',

      'privacy.kicker': 'Приватность',
      'privacy.h1': 'Приватность и ноль телеметрии',
      'privacy.lead': 'Коротко и без юридической воды: как обращаются с данными сайт connect.zilore.app и настольное приложение Zilore Connect.',
      'privacy.h2.1': '1. Сайт connect.zilore.app',
      'privacy.s1.1': 'Без трекеров и рекламы: на сайте нет Google Analytics, Яндекс.Метрики, рекламных пикселей и сторонних шрифтов.',
      'privacy.s1.2': 'Без отслеживающих cookie: выбранная тема и язык хранятся только локально в вашем браузере.',
      'privacy.s1.3': 'Полная автономность: все ресурсы и данные о версиях загружаются строго с connect.zilore.app по HTTPS — ноль сторонних запросов и CDN.',
      'privacy.h2.2': '2. Приложение Zilore Connect',
      'privacy.s2.1': 'Локальное хранение: все профили серверов, пароли и приватные ключи остаются исключительно на вашем устройстве и защищены средствами Windows (либо вашим мастер-паролем в контейнере .zilorevault на базе AES-256).',
      'privacy.s2.2': 'Ноль фоновой телеметрии: программа не собирает статистику использования, адреса ваших серверов или вводимые команды.',
      'privacy.s2.3': 'Сетевые запросы по желанию: проверка обновлений обращается только к официальному источнику релизов и сверяет контрольную сумму SHA-256 перед установкой.',
      'privacy.h2.3': '3. Контакты и официальные тексты',
      'privacy.s3.1': 'По вопросам приватности и безопасности обращайтесь напрямую на support@zilore.app.',

      'terms.kicker': 'Правовая информация',
      'terms.h1': 'Лицензионное соглашение (EULA)',
      'terms.lead': 'Краткое изложение ключевых условий использования Zilore Connect и прямые ссылки на полные юридические тексты.',
      'terms.h2.1': 'Ключевые положения',
      'terms.p1': 'Правообладатель: Zilore (Республика Беларусь), официальный портал — connect.zilore.app, связь — support@zilore.app.',
      'terms.p2': 'Использование программы (включая установщик Setup.exe, MSI и портативную сборку Portable) означает согласие с условиями действующего Лицензионного соглашения.',
      'terms.p3': 'Ответственность за сохранность мастер-паролей, резервных копий .zilorevault и правомерный доступ к администрируемым серверам несёт пользователь.',
      'terms.p4': 'Полный перечень используемых открытых библиотек и их лицензий поставляется вместе с приложением в файле THIRD-PARTY-NOTICES.txt.',
      'terms.h2.2': 'Официальные тексты документов',
      'terms.docs.desc': 'Полные редакции соглашений доступны локально на сайте и внутри приложения в разделе «О программе → Правовая информация»:',
      'terms.btn.ru': 'Лицензионное соглашение (RU)',
      'terms.btn.en': 'End User License Agreement (EN)',
      'terms.btn.tp': 'Сторонние компоненты',

      'e404.title': 'Страница не найдена',
      'e404.desc': 'Возможно, ссылка устарела или была введена с опечаткой.',
      'e404.home': 'Вернуться на connect.zilore.app',
      'e404.dl': 'Скачать на GitHub',

      'footer.about': 'Нативная рабочая станция SSH, SFTP и DevOps для Windows. Создана для людей и системных администраторов — быстро, локально и без лишнего шума.',
      'footer.col.product': 'Продукт',
      'footer.col.resources': 'Ресурсы',
      'footer.col.legal': 'Правовая информация и связь',
      'footer.privacy': 'Приватность',
      'footer.terms': 'Лицензия (EULA)',
      'footer.rights': 'Все права защищены',
      'footer.releases': 'GitHub Releases',

      'aria.theme.toLight': 'Переключить на светлую тему',
      'aria.theme.toDark': 'Переключить на тёмную тему',
      'aria.lang.switch': 'Switch language to English',
      'aria.top': 'Наверх',
      'aria.lb.prev': 'Предыдущий скриншот',
      'aria.lb.next': 'Следующий скриншот',
      'hero.ny': 'С наступающим 2027 годом!',
      'ny.card.title': 'С наступающим Новым 2027 годом!',
      'ny.card.title.fmt': 'С наступающим Новым {y} годом!',
      'ny.card.title.arrived': 'С Новым {y} годом!',
      'ny.card.arrivedBanner': 'С наступившим Новым {y} годом!',
      'ny.card.desc': 'Пусть серверы работают без единого сбоя, аптайм бьёт рекорды, а праздники пройдут спокойно и без ночных алертов.',
      'ny.cd.until': 'До Нового года:',
      'ny.cd.d': 'дн',
      'ny.cd.h': 'ч',
      'ny.cd.m': 'мин',
      'ny.cd.s': 'сек',
      'ny.tz.local': 'Локальное',
      'ny.tz.msk': 'МСК (UTC+3)',
      'ny.tz.utc': 'UTC',
      'ny.gift.btn': 'Открыть новогоднее пожелание',
      'ny.gift.next': 'Ещё одно пожелание',
      'footer.ny': 'С наступающим 2027 годом!',
      'footer.ny.fmt': 'С наступающим {y} годом!',
      'aria.festive.off': 'Выключить новогоднее оформление',
      'aria.festive.on': 'Включить новогоднее оформление',
      'aria.tz.switch': 'Переключить часовой пояс таймера',
      'aria.lb.close': 'Закрыть просмотр'
    },
    en: {
      'meta.home.title': 'Zilore Connect — Corporate Native SSH, SFTP & DevOps Workstation for Windows',
      'meta.home.desc': 'Native SSH client with Post-Quantum encryption, dual-pane SFTP, Linux monitor, security audit, and 15 modules built for system administrators on Windows 10/11.',
      'meta.docs.title': 'Documentation & Keyboard Shortcuts — Zilore Connect',
      'meta.docs.desc': 'Quick start guide, core server workflows, encrypted profile transfer, and keyboard shortcuts reference for Zilore Connect v1.0.0.',
      'meta.security.title': 'Security & Trust Center — Zilore Connect',
      'meta.security.desc': 'Zilore Connect security architecture: Post-Quantum SSH (PQC), local credential and backup encryption, isolated plugin sandbox, and SHA-256 verification.',
      'meta.changelog.title': 'Release History — Zilore Connect',
      'meta.changelog.desc': 'What is new in Zilore Connect v1.0.0: native GPU terminal, Post-Quantum SSH, dual-pane SFTP, Linux Security Center, and 15 modules.',
      'meta.privacy.title': 'Privacy & Zero Telemetry — Zilore Connect',
      'meta.privacy.desc': 'Privacy policy for connect.zilore.app and Zilore Connect desktop app: zero telemetry, zero trackers, local encryption.',
      'meta.terms.title': 'License Agreement (EULA) — Zilore Connect',
      'meta.terms.desc': 'Terms of use for Zilore Connect software across personal and corporate environments.',
      'meta.notfound.title': '404 — Page Not Found · Zilore Connect',
      'meta.notfound.desc': 'The requested page on connect.zilore.app was not found.',

      'skip': 'Skip to main content',
      'nav.features': 'Features',
      'nav.screenshots': 'Screenshots',
      'nav.docs': 'Docs',
      'nav.security': 'Security',
      'nav.changelog': 'Releases',
      'nav.download': 'Download',
      'nav.cta': 'Download',

      'hero.eyebrow': 'Windows 10 / 11 · Post-Quantum SSH',
      'hero.title': 'Unified SSH, SFTP & DevOps Workstation',
      'hero.lead': 'A fast native server management tool without Electron bloat. Terminal, dual-pane SFTP, live monitoring, Linux security audit, and config editor — in one clean window.',
      'hero.download': 'Download Zilore Connect',
      'hero.docs': 'Documentation',
      'hero.fact1': 'Instant launch with zero browser bloat',
      'hero.fact2': 'Zero telemetry or cloud accounts',
      'hero.fact3': 'English & Russian interface',
      'hero.status': 'Native UI · 10 live screenshots',
      'hero.status.right': '15 Modules · Offline-Ready',

      'tab.terminal': 'Explorer & SFTP',
      'tab.security': 'Security',
      'tab.plugins': 'Modules & Cloud',
      'tab.editor': 'Editor',

      'phil.kicker': 'Product Philosophy',
      'phil.title': 'Built for People and System Administrators',
      'phil.lead': 'Zilore Connect is crafted first and foremost for everyday comfort when working with servers — without forced subscriptions, redundant clicks, or cluttered layouts. Every tool is refined to feel effortless in daily operations.',
      'phil.p1.title': 'Thoughtful Everyday Comfort',
      'phil.p1.desc': 'Consistent window logic, intuitive shortcuts, instant Ctrl+K command palette, always-on-top pinning for key tools, and a calm interface free of visual noise.',
      'phil.p2.title': 'Respect for Time & PC Resources',
      'phil.p2.desc': 'No embedded browser eating hundreds of megabytes of RAM. Instant launch, resilient sessions over unstable links, and full offline capability.',
      'phil.p3.title': 'Respect for Privacy',
      'phil.p3.desc': 'Server addresses, passwords, and SSH keys remain strictly on your machine. No mandatory registration and zero background telemetry.',

      'features.kicker': 'What is inside',
      'features.title': 'Everything for your servers — in one workspace',
      'features.desc': 'Zilore Connect replaces separate terminal, SFTP, config editor, and monitoring utilities with one fast and intuitive Windows app.',
      'f1.title': 'Fast Native Terminal',
      'f1.desc': 'Crisp font rendering with zero browser engine overhead. Full htop, vim, and tmux fidelity, pop-out window, local console, and responsive typing even on high-latency links.',
      'f1.tag': 'SSH · Local Console · Auto-Reconnect',
      'f2.title': 'Dual-Pane SFTP & Windows Drive',
      'f2.desc': 'Mount servers as Windows drive letters (Z:–N:) driver-free via built-in WebDAV or optional WinFsp, pin permanently on startup, Drag-Out to Explorer, Direct FXP, and SCP fallback.',
      'f2.tag': 'Drive Z: · Drag-Out · Direct FXP · SCP',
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
      'sec.more': 'Explore the Security Center',
      's1.title': 'Post-Quantum SSH Encryption (PQC)',
      's1.desc': 'Automatically negotiates hybrid post-quantum key exchange (mlkem768x25519) on modern OpenSSH servers with a live PQC badge and strict host key verification.',
      's2.title': 'Encrypted Vault & 1-Click Server Backup',
      's2.desc': 'Local credentials are protected by Windows security. Export all servers, passwords, and keys into a single AES-256 .zilorevault backup or open KeePass databases anytime.',
      's3.title': 'Isolated Extension Sandbox',
      's3.desc': 'Connected modules run inside a restricted sandbox with memory/CPU limits and digital signature checks, keeping the main application safe.',
      's4.title': 'File Verification & Zero Telemetry',
      's4.desc': 'Every release ships with SHA-256 checksums and a public publisher certificate (.cer) for GPO trust. Built-in updates verify signature and hash before launching — zero telemetry.',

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
      'dl.ent.desc': 'Corporate MSI package with Windows GPO policies, public publisher certificate (.cer), 15 modular extensions, and standalone zilore-cli.',
      'dl.ent.btn': 'All Release Files',

      'verify.title': 'Verify File Authenticity (SHA-256 in PowerShell)',
      'verify.date.default': 'Source: GitHub Releases',
      'verify.date.prefix': 'Published: ',
      'verify.copy': 'Copy',
      'verify.copied': 'Copied',
      'verify.selectHint': 'Selected (Ctrl+C)',
      'verify.sums': 'Compare with SHA256SUMS.txt on GitHub',
      'verify.cert': 'Public Publisher Certificate (.cer for GPO)',
      'verify.notes': 'What is new in v1.0.0',
      'verify.docs': 'Docs & Shortcuts',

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

      'sup.title': 'Documentation & Support',
      'sup.desc': 'Guides, keyboard shortcuts, security policy, and direct contact with the developer.',
      'sup.guide': 'User Guide',
      'sup.keys': 'Keyboard Shortcuts',
      'sup.issues': 'Report an Issue (GitHub)',

      'docs.kicker': 'Documentation',
      'docs.h1': 'User Guide & Keyboard Shortcuts',
      'docs.lead': 'Everything you need to get started in 2 minutes and work comfortably every day. Full offline guides are also bundled inside the app via F1 and Shift+F1.',
      'docs.start.title': 'Quick Start in 3 Steps',
      'docs.s1.t': 'Install or Extract',
      'docs.s1.d': 'Run Setup.exe or extract Portable ZIP to any folder. All required .NET 10 runtime libraries are already bundled.',
      'docs.s2.t': 'Add Your Server & Keys',
      'docs.s2.d': 'Open Settings → Servers (Ctrl+,), enter host, username, and SSH key or password. ProxyJump and Windows SSH-Agent are supported out of the box.',
      'docs.s3.t': 'Manage in One Window',
      'docs.s3.d': 'Transfer files in dual-pane SFTP, mount remote hosts as Windows drives (Z:–N:), open the console, live Server Monitor, or Linux Security Center in one window.',
      'docs.keys.title': 'Core Keyboard Shortcuts',
      'docs.keys.desc': 'Most workflows in Zilore Connect can be driven smoothly without leaving the keyboard.',
      'docs.col.key': 'Shortcut',
      'docs.col.act': 'Action',
      'docs.k1': 'Command Palette — instant search across servers, snippets, and tools',
      'docs.k2': 'Focus the address bar in the active explorer pane (Windows / SFTP)',
      'docs.k3': 'Open Settings Center (non-modal, does not block the main window)',
      'docs.k4': 'Show or hide hidden (.dot) files in both panes',
      'docs.k5': 'Batch Multi-Rename Tool',
      'docs.k6': 'Quick file transfer between local PC and remote server',
      'docs.k7': 'Open built-in offline User Guide / full Keyboard Shortcuts reference',
      'docs.corp.title': 'Profile Backup & Enterprise Deployment',
      'docs.c1': 'Full Server Backup: in Settings → Servers or via right-click on the server list, choose "Backup" to export one AES-256 encrypted .zilorevault file with all hosts, logins, passwords, and keys.',
      'docs.c2': 'For corporate environments: MSI installer, Windows Group Policy templates (ADMX/ADML), public ZiloreConnect_Publisher.cer, standalone zilore-cli, and self-hosted Zilore TeamVault server.',
      'docs.c3': 'Full Markdown guides are also available in the GitHub repository for offline reading and printing.',
      'docs.btn.user': 'Full User Guide (Markdown)',
      'docs.btn.admin': 'Administrator Guide (GPO / MSI)',
      'docs.btn.keys': 'All Keyboard Shortcuts',

      'secp.kicker': 'Security & Trust Center',
      'secp.h1': 'Protection Architecture & Release Verification',
      'secp.lead': 'Zilore Connect is built around security and local ownership first: your keys never leave your device, and every release is cryptographically verifiable.',
      'secp.verify.h2': 'How to Verify a Downloaded Package',
      'secp.verify.p': 'Before installing, compute the SHA-256 hash in PowerShell and compare it with the official SHA256SUMS.txt file on GitHub Releases:',
      'secp.report.h2': 'Coordinated Vulnerability Disclosure',
      'secp.report.p': 'If you discover a security issue in the desktop app or on connect.zilore.app, please report it privately prior to public disclosure:',
      'secp.r1': 'Direct email: support@zilore.app (include [SECURITY] in the subject line).',
      'secp.r2': 'Initial acknowledgment within 48 hours.',
      'secp.r3': 'Supported versions: 1.0.x branch (current release).',

      'chg.kicker': 'Version History',
      'chg.h1': 'Zilore Connect Releases',
      'chg.lead': 'Key highlights of each stable release, distribution contents, and direct links to official packages.',
      'chg.v100.title': 'Zilore Connect v1.0.0 — Stable Release',
      'chg.v100.date': 'December 2026',
      'chg.v100.mods': '15 Modules',
      'chg.s1.h': 'Terminal & High-Latency Resilience',
      'chg.s1.1': 'Native GPU terminal rendering with crisp fonts, HiDPI support, and zero embedded browser memory overhead.',
      'chg.s1.2': 'Predictive local echo on high-RTT links, instant network roaming check on Wi-Fi/VPN switches, and optional tmux auto-attach.',
      'chg.s1.3': 'Pop-out terminal window with always-on-top Pin toggle, local console, and QR code recognition.',
      'chg.s2.h': 'Dual-Pane SFTP, Editor & Archiver',
      'chg.s2.1': 'Mount SFTP as Windows drive letters (Z:–N:) via built-in driver-free WebDAV (Keep-Alive, 3-tier cache, isolated channel pool) or optional WinFsp, with permanent startup pinning.',
      'chg.s2.2': 'Virtual-file Drag-Out directly to Windows Explorer, Direct FXP Server-to-Server transfer, and automatic SCP + POSIX shell fallback.',
      'chg.s2.3': 'Multi-tab remote SFTP editor (.bak), encrypted archiver (ZIP, 7z, tar.zst), folder comparison, and 8-algorithm HashTab.',
      'chg.s3.h': 'Monitoring, Linux Security & Server Backup',
      'chg.s3.1': 'Real-time Server Monitor: CPU, RAM, disks, network, Docker/Podman, systemd, Cron, and UFW.',
      'chg.s3.2': 'Linux Security Center: 100-point hardening score, full-width search, Dry-Run preview, and 1-click remediation.',
      'chg.s3.3': '1-click backup and restore of all servers, passwords, and keys into a single AES-256 .zilorevault file.',
      'chg.s3.4': 'Unified Windows 11 Fluent redesign of VNC Viewer, RDP Client, and NetOps Console, plus non-modal Settings Center.',
      'chg.btn.dl': 'Download v1.0.0 on GitHub',
      'chg.btn.verify': 'Install Options & SHA-256',

      'privacy.kicker': 'Privacy',
      'privacy.h1': 'Privacy & Zero Telemetry',
      'privacy.lead': 'Short and straightforward: how connect.zilore.app and the Zilore Connect desktop application handle your data.',
      'privacy.h2.1': '1. connect.zilore.app Website',
      'privacy.s1.1': 'Zero trackers or ads: this site uses no Google Analytics, advertising pixels, or external font/script CDNs.',
      'privacy.s1.2': 'Zero tracking cookies: your selected theme and language are stored strictly locally in your browser.',
      'privacy.s1.3': '100% self-contained: all assets and release metadata are served strictly from connect.zilore.app over HTTPS with zero third-party network calls.',
      'privacy.h2.2': '2. Zilore Connect Desktop Application',
      'privacy.s2.1': 'Local-first storage: all server profiles, passwords, and private keys remain strictly on your machine protected by Windows security (or your master password inside an AES-256 .zilorevault archive).',
      'privacy.s2.2': 'Zero background telemetry: the app never collects usage analytics, server addresses, or terminal commands.',
      'privacy.s2.3': 'Optional update checks: update checks query only the official release source and verify the SHA-256 checksum before launch.',
      'privacy.h2.3': '3. Contact & Official Texts',
      'privacy.s3.1': 'For privacy and security inquiries, contact support@zilore.app directly.',

      'terms.kicker': 'Legal',
      'terms.h1': 'End User License Agreement (EULA)',
      'terms.lead': 'A concise summary of key usage terms for Zilore Connect along with links to the full official legal texts.',
      'terms.h2.1': 'Key Provisions',
      'terms.p1': 'Rights Holder: Zilore (Republic of Belarus), official portal — connect.zilore.app, contact — support@zilore.app.',
      'terms.p2': 'Installing or running the software (including Setup.exe, MSI, and Portable builds) constitutes acceptance of the active License Agreement.',
      'terms.p3': 'The user is solely responsible for safeguarding master passwords, .zilorevault backups, and authorized access to managed servers.',
      'terms.p4': 'The complete inventory of open-source libraries and their licenses is bundled in THIRD-PARTY-NOTICES.txt.',
      'terms.h2.2': 'Official Legal Documents',
      'terms.docs.desc': 'Full texts are available locally on this portal and inside the application under About → Legal:',
      'terms.btn.ru': 'License Agreement (RU)',
      'terms.btn.en': 'End User License Agreement (EN)',
      'terms.btn.tp': 'Third-Party Notices',

      'e404.title': 'Page Not Found',
      'e404.desc': 'The link may be outdated or mistyped.',
      'e404.home': 'Return to connect.zilore.app',
      'e404.dl': 'Download on GitHub',

      'footer.about': 'Native SSH, SFTP, and DevOps workstation for Windows. Built for people and system administrators — fast, local, and clutter-free.',
      'footer.col.product': 'Product',
      'footer.col.resources': 'Resources',
      'footer.col.legal': 'Legal & Contact',
      'footer.privacy': 'Privacy',
      'footer.terms': 'License (EULA)',
      'footer.rights': 'All rights reserved',
      'footer.releases': 'GitHub Releases',

      'aria.theme.toLight': 'Switch to light theme',
      'aria.theme.toDark': 'Switch to dark theme',
      'aria.lang.switch': 'Переключить язык на русский',
      'aria.top': 'Back to top',
      'aria.lb.prev': 'Previous screenshot',
      'aria.lb.next': 'Next screenshot',
      'hero.ny': 'Happy New Year 2027!',
      'ny.card.title': 'Happy New Year 2027!',
      'ny.card.title.fmt': 'Countdown to {y}!',
      'ny.card.title.arrived': 'Happy New Year {y}!',
      'ny.card.arrivedBanner': 'Welcome to {y}!',
      'ny.card.desc': 'Wishing you rock-solid uptime, smooth deployments, and peaceful holidays with zero midnight alerts.',
      'ny.cd.until': 'Until New Year:',
      'ny.cd.d': 'd',
      'ny.cd.h': 'h',
      'ny.cd.m': 'm',
      'ny.cd.s': 's',
      'ny.tz.local': 'Local',
      'ny.tz.msk': 'MSK (UTC+3)',
      'ny.tz.utc': 'UTC',
      'ny.gift.btn': 'Open New Year Wish',
      'ny.gift.next': 'Another Wish',
      'footer.ny': 'Happy New Year 2027!',
      'footer.ny.fmt': 'Happy New Year {y}!',
      'aria.festive.off': 'Disable New Year decorations',
      'aria.festive.on': 'Enable New Year decorations',
      'aria.tz.switch': 'Switch countdown timezone',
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
    giftIndex: -1,
    cdTz: 'local',
    cdTimerId: null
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
    var color = theme === 'light' ? '#f5f6f8' : '#1c1e22';
    for (var i = 0; i < metas.length; i++) {
      if (!metas[i].getAttribute('media')) {
        metas[i].setAttribute('content', color);
      }
    }
  }


  function isFestiveActive() {
    return document.documentElement.getAttribute('data-festive') !== 'off';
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

  function applyFestive(enabled) {
    var val = enabled ? 'on' : 'off';
    document.documentElement.setAttribute('data-festive', val);
    safeStorageSet(window.localStorage, 'zc_festive', val);
    syncFestiveControl();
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
    el.textContent = state.publishedAt
      ? dict['verify.date.prefix'] + state.publishedAt
      : dict['verify.date.default'];
  }

  function syncLocalizedLinksAndMedia(dict) {
    var links = DOC_LINKS[state.lang] || DOC_LINKS.ru;
    var guideEl = document.getElementById('doc-guide-link');
    var adminEl = document.getElementById('doc-admin-link');
    var keysEl = document.getElementById('doc-keys-link');
    if (guideEl) guideEl.setAttribute('href', links.guide);
    if (adminEl) adminEl.setAttribute('href', links.admin);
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
    refreshCountdownNow();
    var openDlg = document.getElementById('lightbox');
    if (openDlg && openDlg.open) renderLightboxSlide();
  }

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
    var safeCert = normalizeSafeReleaseUrl(raw.certUrl);
    return {
      tag: raw.tag,
      publishedAt: safeDate,
      setup: sanitizeAssetEntry(raw.setup),
      portable: sanitizeAssetEntry(raw.portable),
      msi: sanitizeAssetEntry(raw.msi),
      sumsUrl: safeSums || null,
      certUrl: safeCert || null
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
        if (cmdEl) cmdEl.textContent = 'Get-FileHash .\\' + state.setupFile + ' -Algorithm SHA256';
        var cmdSec = document.getElementById('sha-cmd-sec');
        if (cmdSec) cmdSec.textContent = 'Get-FileHash .\\' + state.setupFile + ' -Algorithm SHA256';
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
      var sumsLinks = document.querySelectorAll('[data-release-sums]');
      for (var s = 0; s < sumsLinks.length; s++) sumsLinks[s].setAttribute('href', data.sumsUrl);
    }
    if (data.certUrl) {
      var certLinks = document.querySelectorAll('[data-release-cert]');
      for (var c = 0; c < certLinks.length; c++) certLinks[c].setAttribute('href', data.certUrl);
    }
  }

  function loadLatestRelease() {
    if (!document.querySelector('[data-release-asset="setup"]') && !document.getElementById('sha-cmd-sec')) return;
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
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, 4000) : null;

    window.fetch(LOCAL_RELEASE_URL, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      cache: 'no-cache',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller ? controller.signal : undefined
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.json();
      })
      .then(function (json) {
        var parsed = sanitizeReleasePayload(json);
        if (!parsed) return;
        safeStorageSet(window.sessionStorage, RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), payload: parsed }));
        applyReleaseData(parsed);
      })
      .catch(function () { /* offline or local file:// fallback active */ })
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
        cards[i].classList.toggle('is-hidden', !(cat === 'all' || cardCat === cat));
      }
      for (var b = 0; b < filterBtns.length; b++) {
        filterBtns[b].setAttribute('aria-pressed', filterBtns[b].getAttribute('data-gallery-filter') === cat ? 'true' : 'false');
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
          for (var m = 0; m < links.length; m++) links[m].classList.remove('is-active');
          if (map[activeId]) map[activeId].classList.add('is-active');
        }
      }
    }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });

    for (var t = 0; t < targets.length; t++) observer.observe(targets[t]);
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

    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) closeLightbox(); });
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


  function formatLocalUtcOffset() {
    var offMin = -new Date().getTimezoneOffset();
    var sign = offMin >= 0 ? '+' : '-';
    var absMin = Math.abs(offMin);
    var hrs = Math.floor(absMin / 60);
    var mins = absMin % 60;
    return 'UTC' + sign + hrs + (mins > 0 ? ':' + (mins < 10 ? '0' + mins : String(mins)) : '');
  }

  function computeCountdownState(tzMode) {
    var nowMs = Date.now();
    var yr, mo, dy, targetMs;
    if (tzMode === 'utc') {
      var u = new Date(nowMs);
      yr = u.getUTCFullYear();
      mo = u.getUTCMonth();
      dy = u.getUTCDate();
      targetMs = Date.UTC(yr + 1, 0, 1, 0, 0, 0);
    } else if (tzMode === 'msk') {
      var mskOffsetMs = 3 * 3600 * 1000;
      var m = new Date(nowMs + mskOffsetMs);
      yr = m.getUTCFullYear();
      mo = m.getUTCMonth();
      dy = m.getUTCDate();
      targetMs = Date.UTC(yr + 1, 0, 1, 0, 0, 0) - mskOffsetMs;
    } else {
      var l = new Date(nowMs);
      yr = l.getFullYear();
      mo = l.getMonth();
      dy = l.getDate();
      targetMs = new Date(yr + 1, 0, 1, 0, 0, 0).getTime();
    }

    var isCelebrationWeek = (mo === 0 && dy <= 7);
    var displayYear = isCelebrationWeek ? yr : (yr + 1);
    var remainingMs = Math.max(0, targetMs - nowMs);
    return {
      isArrived: isCelebrationWeek,
      displayYear: displayYear,
      remainingMs: remainingMs
    };
  }

  function refreshCountdownNow() {
    var cdWrap = document.getElementById('ny-countdown');
    var arrBanner = document.getElementById('cd-arrived-banner');
    var tzBtn = document.getElementById('cd-tz-toggle');
    var dict = I18N[state.lang] || I18N.ru;
    var info = computeCountdownState(state.cdTz);
    var yrStr = String(info.displayYear);

    var heroNy = document.querySelector('[data-i18n="hero.ny"]');
    if (heroNy) heroNy.textContent = dict['footer.ny.fmt'].replace('{y}', yrStr);
    var footNy = document.querySelectorAll('[data-i18n="footer.ny"]');
    for (var f = 0; f < footNy.length; f++) {
      footNy[f].textContent = dict['footer.ny.fmt'].replace('{y}', yrStr);
    }

    if (!cdWrap) return;

    if (tzBtn) {
      var tzText = state.cdTz === 'utc'
        ? dict['ny.tz.utc']
        : (state.cdTz === 'msk' ? dict['ny.tz.msk'] : dict['ny.tz.local'] + ' (' + formatLocalUtcOffset() + ')');
      tzBtn.textContent = tzText;
      tzBtn.setAttribute('aria-label', dict['aria.tz.switch']);
      tzBtn.setAttribute('title', dict['aria.tz.switch']);
    }

    var heading = document.getElementById('holiday-heading');
    if (info.isArrived) {
      cdWrap.hidden = true;
      if (arrBanner) {
        arrBanner.hidden = false;
        arrBanner.textContent = dict['ny.card.arrivedBanner'].replace('{y}', yrStr);
      }
      if (heading) heading.textContent = dict['ny.card.title.arrived'].replace('{y}', yrStr);
      return;
    }

    cdWrap.hidden = false;
    if (arrBanner) arrBanner.hidden = true;
    if (heading) heading.textContent = dict['ny.card.title.fmt'].replace('{y}', yrStr);

    var pluralUnit = function (n, ruForms, enForms) {
      if (state.lang !== 'ru') return n === 1 ? enForms[0] : enForms[1];
      var m100 = n % 100;
      var m10 = n % 10;
      if (m100 >= 11 && m100 <= 14) return ruForms[2];
      if (m10 === 1) return ruForms[0];
      if (m10 >= 2 && m10 <= 4) return ruForms[1];
      return ruForms[2];
    };
    var dEl = document.getElementById('cd-days');
    var hEl = document.getElementById('cd-hours');
    var mEl = document.getElementById('cd-mins');
    var sEl = document.getElementById('cd-secs');
    var dLbl = document.getElementById('cd-days-lbl');
    var hLbl = document.getElementById('cd-hours-lbl');
    var mLbl = document.getElementById('cd-mins-lbl');
    var sLbl = document.getElementById('cd-secs-lbl');
    var totalSec = Math.max(0, Math.floor(info.remainingMs / 1000));
    var dVal = Math.floor(totalSec / 86400);
    var hVal = Math.floor((totalSec % 86400) / 3600);
    var mVal = Math.floor((totalSec % 3600) / 60);
    var sVal = totalSec % 60;
    var pad2 = function (v) { return v < 10 ? '0' + v : String(v); };
    if (dEl) dEl.textContent = String(dVal);
    if (hEl) hEl.textContent = pad2(hVal);
    if (mEl) mEl.textContent = pad2(mVal);
    if (sEl) sEl.textContent = pad2(sVal);
    if (dLbl) dLbl.textContent = pluralUnit(dVal, ['день', 'дня', 'дней'], ['day', 'days']);
    if (hLbl) hLbl.textContent = pluralUnit(hVal, ['час', 'часа', 'часов'], ['hr', 'hrs']);
    if (mLbl) mLbl.textContent = pluralUnit(mVal, ['минута', 'минуты', 'минут'], ['min', 'mins']);
    if (sLbl) sLbl.textContent = pluralUnit(sVal, ['секунда', 'секунды', 'секунд'], ['sec', 'secs']);
  }

  function scheduleNextCountdownTick() {
    if (state.cdTimerId !== null) {
      window.clearTimeout(state.cdTimerId);
      state.cdTimerId = null;
    }
    if (document.hidden || !document.getElementById('ny-countdown')) return;
    var delayMs = Math.max(50, 1000 - (Date.now() % 1000) + 20);
    state.cdTimerId = window.setTimeout(function () {
      refreshCountdownNow();
      scheduleNextCountdownTick();
    }, delayMs);
  }

  function initNewYearCountdownAndGift() {
    var savedTz = safeStorageGet(window.localStorage, 'zc_cd_tz');
    if (savedTz === 'local' || savedTz === 'msk' || savedTz === 'utc') {
      state.cdTz = savedTz;
    }

    var tzBtn = document.getElementById('cd-tz-toggle');
    if (tzBtn) {
      tzBtn.addEventListener('click', function () {
        var order = ['local', 'msk', 'utc'];
        var idx = order.indexOf(state.cdTz);
        state.cdTz = order[(idx + 1) % order.length];
        safeStorageSet(window.localStorage, 'zc_cd_tz', state.cdTz);
        refreshCountdownNow();
        scheduleNextCountdownTick();
      });
    }

    refreshCountdownNow();
    scheduleNextCountdownTick();

    var cardEl = document.getElementById('holiday-2027');
    var giftBtn = document.getElementById('open-gift-btn');
    var wishBox = document.getElementById('gift-wish-box');
    var burstHost = document.getElementById('gift-burst-host');

    var triggerGiftSurprise = function () {
      if (!wishBox) return;
      var wishes = GIFT_WISHES[state.lang] || GIFT_WISHES.ru;
      state.giftIndex = (state.giftIndex + 1) % wishes.length;
      wishBox.textContent = wishes[state.giftIndex];
      wishBox.hidden = false;

      var dict = I18N[state.lang] || I18N.ru;
      var lbl = giftBtn ? giftBtn.querySelector('span') : null;
      if (lbl) lbl.textContent = dict['ny.gift.next'];

      if (cardEl) {
        cardEl.classList.remove('is-gift-opening');
        void cardEl.offsetWidth;
        cardEl.classList.add('is-gift-opening');
        window.setTimeout(function () { cardEl.classList.remove('is-gift-opening'); }, 950);
      }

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
    };

    if (giftBtn) giftBtn.addEventListener('click', triggerGiftSurprise);
    var svgGifts = document.querySelectorAll('[data-gift-trigger]');
    for (var g = 0; g < svgGifts.length; g++) {
      svgGifts[g].addEventListener('click', triggerGiftSurprise);
      svgGifts[g].addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          triggerGiftSurprise();
        }
      });
    }
  }

  function initVisibilityPause() {
    var syncHidden = function () {
      var isHidden = !!document.hidden;
      document.documentElement.setAttribute('data-tab-hidden', isHidden ? 'true' : 'false');
      if (isHidden) {
        if (state.cdTimerId !== null) {
          window.clearTimeout(state.cdTimerId);
          state.cdTimerId = null;
        }
      } else {
        refreshCountdownNow();
        scheduleNextCountdownTick();
      }
    };
    document.addEventListener('visibilitychange', syncHidden);
    window.addEventListener('focus', function () {
      refreshCountdownNow();
      scheduleNextCountdownTick();
    });
    window.addEventListener('pageshow', function () {
      refreshCountdownNow();
      scheduleNextCountdownTick();
    });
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
    initNewYearCountdownAndGift();
    applyLanguage(state.lang);
    initCopyButtons();
    initShowcaseAccessibility();
    initGalleryFilters();
    initScrollSpyAndBackToTop();
    initLightbox();
    loadLatestRelease();
  });
})();
