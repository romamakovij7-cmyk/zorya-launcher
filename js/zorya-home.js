(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Відкрити меню');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-label', 'Відкрити меню');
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
      if (note) note.textContent = `${installer.name} · актуальна версія`;
    }).catch(() => {
      if (note) note.textContent = 'Якщо завантаження не почнеться, відкриється сторінка релізу.';
    });
  }
})();
