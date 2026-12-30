(() => {
  const buttons = document.querySelectorAll('.blog-lang .lang-toggle');
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  const pageLanguage = currentFile.endsWith('.en.html') ? 'en' : 'it';
  const update = lang => {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  };
  window.RICCARDO_I18N.setLang(pageLanguage);
  update(pageLanguage);
  buttons.forEach(button => button.addEventListener('click', () => {
    const lang = button.dataset.lang;
    if (lang === pageLanguage) return;
    const base = currentFile.replace(/(?:\.en)?\.html$/, '');
    const target = `${base}${lang === 'en' ? '.en' : ''}.html`;
    window.RICCARDO_I18N.setLang(lang);
    location.assign(target + location.hash);
  }));
  document.addEventListener('riccardo:lang', event => update(event.detail));
})();
