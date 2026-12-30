(() => {
  if (location.protocol !== 'file:') return;
  document.querySelectorAll('.post-videos').forEach(section => {
    section.querySelectorAll('.video-frame').forEach(frame => frame.remove());
    const notice = document.createElement('p');
    notice.className = 'video-local-notice';
    notice.textContent = document.documentElement.lang === 'en'
      ? 'To play videos here, start the local preview using “Anteprima blog.cmd” in the site folder. You can also use the YouTube links above.'
      : 'Per riprodurre i video qui, avvia l’anteprima locale con il file “Anteprima blog.cmd” nella cartella del sito. Puoi anche usare i collegamenti a YouTube qui sopra.';
    section.appendChild(notice);
  });
})();
