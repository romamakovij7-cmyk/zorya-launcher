(() => {
  const locale = (navigator.languages || [navigator.language || 'en'])
    .map(value => String(value).toLowerCase().split('-')[0])
    .find(value => ['uk', 'ru', 'en'].includes(value)) || 'en';

  const copy = {
    uk: {},
    en: {
      'Лаунчер': 'Launcher', 'Можливості': 'Features', 'Каталог': 'Catalog', 'Завантажити': 'Download',
      'Твій Minecraft. Твої правила.': 'Your Minecraft. Your rules.', 'Грай так,': 'Play the way', 'як': 'you', 'хочеться': 'want', 'тобі.': 'to.',
      'Збірки модів, налаштування та улюблені сервери — усе в одному лаунчері. Менше рутини, більше гри.': 'Modpacks, settings, and favorite servers — all in one launcher. Less setup, more play.',
      'Завантажити лаунчер': 'Download the launcher', 'Дивитися каталог': 'Browse catalog', 'Без підписки': 'No subscription', 'Українська мова': 'English language',
      'Твоя гра готова': 'Your game is ready', 'Збірки в один клік': 'Modpacks in one click', 'Налаштуй під себе': 'Make it yours',
      'ЗБІРКИ Й МОДИ': 'MODPACKS & MODS', 'Підтримувані каталоги': 'Supported catalogs', '01 / Каталог': '01 / Catalog', 'Знайди свою': 'Find your', 'наступну пригоду.': 'next adventure.',
      'Обирай моди, шейдери й готові збірки. Переглядай добірки та відкривай їх у відповідному каталозі.': 'Choose mods, shaders, and ready-made modpacks. Explore collections and open them in their catalog.',
      'ДОБІРКА · ДЛЯ ДОСЛІДЖЕННЯ': 'COLLECTION · EXPLORE', 'Світ, у який': 'A world you', 'хочеться повернутись': 'want to return to',
      'Переглянути моди': 'Browse mods', 'МОДИ ТА ЗБІРКИ': 'MODS & MODPACKS', 'Створи власну історію': 'Create your own story', 'Відкрити CurseForge': 'Open CurseForge',
      'Моди та збірки': 'Mods and modpacks', 'Моди, мапи та текстури': 'Mods, maps, and textures', 'Готові модпаки': 'Ready-made modpacks',
      'Твій стиль — твій вибір': 'Your style, your choice', '02 / Налаштування': '02 / Customization', 'Твій лаунчер.': 'Your launcher.', 'Твій настрій.': 'Your mood.',
      'Підлаштуй інтерфейс під себе: вибери тему, колір і потрібні розділи. Зміни видно одразу.': 'Make the interface yours: choose a theme, color, and the sections you need. Changes appear right away.',
      'Теми та акцентні кольори': 'Themes and accent colors', 'Зручний головний екран': 'A convenient home screen', 'Налаштування пам’яті та Java': 'Memory and Java settings', 'Спробувати Zorya': 'Try Zorya',
      'ТВОЯ БІБЛІОТЕКА': 'YOUR LIBRARY', '03 / Менше налаштувань вручну': '03 / Less manual setup', 'Збірка готова.': 'Your modpack is ready.', 'Час грати.': 'Time to play.',
      'Знаходь контент для своєї версії Minecraft і керуй збірками в одному місці. Лаунчер допомагає організувати файли та запуск гри.': 'Find content for your Minecraft version and manage modpacks in one place. The launcher helps organize files and start the game.',
      'Обери версію': 'Choose a version', 'Додай моди': 'Add mods', 'Запускай гру': 'Start the game', '04 / Прозоро': '04 / Transparency',
      'Ти знаєш,': 'Know', 'що встановлюєш.': 'what you install.', 'Перевіряй джерело файлів та код проєкту. Для входу Microsoft пароль обробляє Microsoft.': 'Check file sources and project code. Microsoft handles your password when you sign in.',
      'Вихідний код на GitHub': 'Source code on GitHub', 'Відкритий код': 'Open source', 'Репозиторій проєкту доступний для перегляду.': 'The project repository is open for review.',
      'Офіційні джерела': 'Official sources', 'Каталоги модів відкриваються напряму у Modrinth, CurseForge та Technic.': 'Mod catalogs open directly on Modrinth, CurseForge, and Technic.',
      'Твій обліковий запис': 'Your account', 'Вхід у Microsoft відбувається через офіційний процес авторизації.': 'Microsoft sign-in uses the official authorization flow.',
      'Почни грати': 'Start playing', 'Твоя наступна': 'Your next', 'історія —': 'adventure is', 'за кліком.': 'one click away.',
      'Zorya Launcher для Windows 10/11, 64-bit.': 'Zorya Launcher for Windows 10/11, 64-bit.', 'Завантажити для Windows': 'Download for Windows',
      'Відкриється сторінка актуального релізу.': 'The latest release page will open.', 'Твій Minecraft — твоя пригода.': 'Your Minecraft, your adventure.',
      'Головний екран Zorya Launcher з персонажем Minecraft і збіркою модів': 'Zorya Launcher library with your modpacks', 'Інтерфейс Zorya Launcher': 'Zorya Launcher modpack library', 'Твоя бібліотека збірок Zorya Launcher': 'Your Zorya Launcher library', 'Бібліотека збірок у Zorya Launcher': 'Modpack library in Zorya Launcher',
      'Minecraft у лісі з шейдерами': 'Minecraft forest with shaders', 'Барвистий світ Minecraft': 'Colorful Minecraft world',
      'Головний екран Zorya Launcher': 'Zorya Launcher modpack library', 'Zorya Launcher — на початок': 'Zorya Launcher — home', 'Відкрити меню': 'Open menu', 'Закрити меню': 'Close menu', 'Головна навігація': 'Main navigation',
      'Лаунчер такий крутий, що йому не потрібна гарна обгортка.': 'This launcher is so cool it does not need a fancy wrapper.', 'Та чи треба?': 'But maybe it does?', 'Треба': 'Let’s do it', 'Windows 10/11, 64 біти.': 'Windows 10/11, 64-bit.', 'Вступ до Zorya Launcher': 'Welcome to Zorya Launcher'
    },
    ru: {
      'Лаунчер': 'Лаунчер', 'Можливості': 'Возможности', 'Каталог': 'Каталог', 'Завантажити': 'Скачать',
      'Твій Minecraft. Твої правила.': 'Твой Minecraft. Твои правила.', 'Грай так,': 'Играй так,', 'як': 'как', 'хочеться': 'хочется', 'тобі.': 'тебе.',
      'Збірки модів, налаштування та улюблені сервери — усе в одному лаунчері. Менше рутини, більше гри.': 'Сборки модов, настройки и любимые серверы — всё в одном лаунчере. Меньше рутины, больше игры.',
      'Завантажити лаунчер': 'Скачать лаунчер', 'Дивитися каталог': 'Открыть каталог', 'Без підписки': 'Без подписки', 'Українська мова': 'Русский язык',
      'Твоя гра готова': 'Твоя игра готова', 'Збірки в один клік': 'Сборки в один клик', 'Налаштуй під себе': 'Настрой под себя',
      'ЗБІРКИ Й МОДИ': 'СБОРКИ И МОДЫ', 'Підтримувані каталоги': 'Поддерживаемые каталоги', '01 / Каталог': '01 / Каталог', 'Знайди свою': 'Найди своё', 'наступну пригоду.': 'следующее приключение.',
      'Обирай моди, шейдери й готові збірки. Переглядай добірки та відкривай їх у відповідному каталозі.': 'Выбирай моды, шейдеры и готовые сборки. Просматривай подборки и открывай их в соответствующем каталоге.',
      'ДОБІРКА · ДЛЯ ДОСЛІДЖЕННЯ': 'ПОДБОРКА · ДЛЯ ИССЛЕДОВАНИЙ', 'Світ, у який': 'Мир, в который', 'хочеться повернутись': 'хочется вернуться',
      'Переглянути моди': 'Посмотреть моды', 'МОДИ ТА ЗБІРКИ': 'МОДЫ И СБОРКИ', 'Створи власну історію': 'Создай свою историю', 'Відкрити CurseForge': 'Открыть CurseForge',
      'Моди та збірки': 'Моды и сборки', 'Моди, мапи та текстури': 'Моды, карты и текстуры', 'Готові модпаки': 'Готовые модпаки',
      'Твій стиль — твій вибір': 'Твой стиль — твой выбор', '02 / Налаштування': '02 / Настройки', 'Твій лаунчер.': 'Твой лаунчер.', 'Твій настрій.': 'Твоё настроение.',
      'Підлаштуй інтерфейс під себе: вибери тему, колір і потрібні розділи. Зміни видно одразу.': 'Настрой интерфейс под себя: выбери тему, цвет и нужные разделы. Изменения видны сразу.',
      'Теми та акцентні кольори': 'Темы и акцентные цвета', 'Зручний головний екран': 'Удобный главный экран', 'Налаштування пам’яті та Java': 'Настройки памяти и Java', 'Спробувати Zorya': 'Попробовать Zorya',
      'ТВОЯ БІБЛІОТЕКА': 'ТВОЯ БИБЛИОТЕКА', '03 / Менше налаштувань вручну': '03 / Меньше ручных настроек', 'Збірка готова.': 'Сборка готова.', 'Час грати.': 'Время играть.',
      'Знаходь контент для своєї версії Minecraft і керуй збірками в одному місці. Лаунчер допомагає організувати файли та запуск гри.': 'Находи контент для своей версии Minecraft и управляй сборками в одном месте. Лаунчер помогает организовать файлы и запуск игры.',
      'Обери версію': 'Выбери версию', 'Додай моди': 'Добавь моды', 'Запускай гру': 'Запускай игру', '04 / Прозоро': '04 / Прозрачно',
      'Ти знаєш,': 'Ты знаешь,', 'що встановлюєш.': 'что устанавливаешь.', 'Перевіряй джерело файлів та код проєкту. Для входу Microsoft пароль обробляє Microsoft.': 'Проверяй источник файлов и код проекта. При входе Microsoft пароль обрабатывает Microsoft.',
      'Вихідний код на GitHub': 'Исходный код на GitHub', 'Відкритий код': 'Открытый код', 'Репозиторій проєкту доступний для перегляду.': 'Репозиторий проекта открыт для просмотра.',
      'Офіційні джерела': 'Официальные источники', 'Каталоги модів відкриваються напряму у Modrinth, CurseForge та Technic.': 'Каталоги модов открываются напрямую в Modrinth, CurseForge и Technic.',
      'Твій обліковий запис': 'Твоя учётная запись', 'Вхід у Microsoft відбувається через офіційний процес авторизації.': 'Вход в Microsoft проходит через официальный процесс авторизации.',
      'Почни грати': 'Начни играть', 'Твоя наступна': 'Твоя следующая', 'історія —': 'история —', 'за кліком.': 'в одном клике.',
      'Zorya Launcher для Windows 10/11, 64-bit.': 'Zorya Launcher для Windows 10/11, 64-bit.', 'Завантажити для Windows': 'Скачать для Windows',
      'Відкриється сторінка актуального релізу.': 'Откроется страница актуального релиза.', 'Твій Minecraft — твоя пригода.': 'Твой Minecraft — твоё приключение.',
      'Головний екран Zorya Launcher з персонажем Minecraft і збіркою модів': 'Библиотека сборок Zorya Launcher', 'Інтерфейс Zorya Launcher': 'Библиотека сборок Zorya Launcher', 'Твоя бібліотека збірок Zorya Launcher': 'Твоя библиотека Zorya Launcher', 'Бібліотека збірок у Zorya Launcher': 'Библиотека сборок в Zorya Launcher',
      'Minecraft у лісі з шейдерами': 'Minecraft в лесу с шейдерами', 'Барвистий світ Minecraft': 'Красочный мир Minecraft',
      'Головний екран Zorya Launcher': 'Библиотека сборок Zorya Launcher', 'Zorya Launcher — на початок': 'Zorya Launcher — наверх', 'Відкрити меню': 'Открыть меню', 'Закрити меню': 'Закрыть меню', 'Головна навігація': 'Главная навигация',
      'Лаунчер такий крутий, що йому не потрібна гарна обгортка.': 'Лаунчер такой крутой, что ему не нужна красивая обёртка.', 'Та чи треба?': 'Но разве не нужна?', 'Треба': 'Давай', 'Windows 10/11, 64 біти.': 'Windows 10/11, 64 бита.', 'Вступ до Zorya Launcher': 'Добро пожаловать в Zorya Launcher'
    }
  };

  const translations = copy[locale];
  document.documentElement.lang = locale;
  const title = {
    uk: 'Zorya Launcher — Minecraft по-своєму',
    en: 'Zorya Launcher — Minecraft your way',
    ru: 'Zorya Launcher — Minecraft по-своему'
  };
  document.title = title[locale];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = locale === 'en'
    ? 'Zorya Launcher — Minecraft launcher with modpacks, simple settings, and a content catalog.'
    : locale === 'ru'
      ? 'Zorya Launcher — лаунчер Minecraft со сборками модов, удобными настройками и каталогом контента.'
      : 'Zorya Launcher — лаунчер Minecraft зі збірками модів, зручними налаштуваннями та каталогом контенту.';

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  for (const node of textNodes) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    if (Object.prototype.hasOwnProperty.call(translations, trimmed)) {
      node.nodeValue = original.replace(trimmed, translations[trimmed]);
    }
  }

  for (const element of document.querySelectorAll('[aria-label]')) {
    const label = element.getAttribute('aria-label');
    if (translations[label]) element.setAttribute('aria-label', translations[label]);
  }
  for (const image of document.querySelectorAll('img[alt]')) {
    const alt = image.getAttribute('alt');
    if (translations[alt]) image.setAttribute('alt', translations[alt]);
  }

  const intro = document.querySelector('#lnIntro');
  if (intro) {
    const finishIntro = download => {
      intro.remove();
      document.documentElement.classList.remove('ln-intro');
      document.documentElement.style.removeProperty('--ir');
      document.documentElement.style.removeProperty('--icx');
      document.documentElement.style.removeProperty('--icy');
      if (download) location.hash = 'download';
    };
    const beginIntro = (button, download) => {
      if (intro.classList.contains('is-go') || intro.classList.contains('is-fade')) return;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const rect = button.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      document.documentElement.style.setProperty('--icx', `${cx}px`);
      document.documentElement.style.setProperty('--icy', `${cy}px`);
      if (reduced) {
        intro.classList.add('is-fade');
        setTimeout(() => finishIntro(download), 350);
        return;
      }
      intro.classList.add('is-go');
      setTimeout(() => {
        const duration = 1100;
        const maxRadius = Math.hypot(window.innerWidth, window.innerHeight) + 80;
        const started = performance.now();
        const animateHole = now => {
          const progress = Math.min(1, (now - started) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          document.documentElement.style.setProperty('--ir', `${Math.ceil(maxRadius * eased)}px`);
          if (progress < 1) requestAnimationFrame(animateHole);
          else finishIntro(download);
        };
        requestAnimationFrame(animateHole);
      }, 480);
    };
    document.querySelector('#lnPlainYes')?.addEventListener('click', event => beginIntro(event.currentTarget, false));
    document.querySelector('#lnPlainDl')?.addEventListener('click', event => beginIntro(event.currentTarget, true));
  }

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open
        ? (locale === 'uk' ? 'Закрити меню' : translations['Закрити меню'])
        : (locale === 'uk' ? 'Відкрити меню' : translations['Відкрити меню']));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', locale === 'uk' ? 'Відкрити меню' : translations['Відкрити меню']);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', locale === 'uk' ? 'Відкрити меню' : translations['Відкрити меню']);
      }
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const download = document.querySelector('#download-button');
  const note = document.querySelector('#download-note');
  if (download) {
    fetch('https://api.github.com/repos/romamakovij7-cmyk/zorya-launcher/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    }).then(response => {
      if (!response.ok) throw new Error('Release info unavailable');
      return response.json();
    }).then(release => {
      const installer = (release.assets || []).find(asset => /\.exe$/i.test(asset.name));
      if (!installer) return;
      download.href = installer.browser_download_url;
      download.setAttribute('download', installer.name);
      if (note) note.textContent = `${installer.name} · ${locale === 'ru' ? 'актуальная версия' : locale === 'en' ? 'latest version' : 'актуальна версія'}`;
    }).catch(() => {
      if (note) note.textContent = locale === 'uk'
        ? 'Якщо завантаження не почнеться, відкриється сторінка релізу.'
        : locale === 'ru'
          ? 'Если загрузка не начнётся, откроется страница релиза.'
          : 'If the download does not start, the release page will open.';
    });
  }
})();
