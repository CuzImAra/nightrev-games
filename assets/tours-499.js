(() => {
  const box = document.querySelector('.video-library');
  if (!box) return;
  const switches = Array.from(box.querySelectorAll('.tour-switch a'));
  const panels = switches.map(link => document.getElementById(link.getAttribute('aria-controls')));
  const videos = panels.map(panel => panel.querySelector('video'));
  function choose(hash) {
    const current = switches.find(link => link.hash === hash);
    if (!current) return;
    switches.forEach((link, index) => {
      const shown = link === current;
      if (shown) link.setAttribute('aria-current', 'true');
      else {
        link.removeAttribute('aria-current');
        videos[index].pause();
      }
      panels[index].hidden = !shown;
    });
  }
  choose(location.hash === '#tracks' ? '#tracks' : '#preview');
  window.addEventListener('hashchange', () => choose(location.hash));
  // Switch before the browser scrolls, including incoming links from the header.
  document.addEventListener('click', event => {
    if (event.button || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
    const link = event.target.closest('a[href="#tracks"],a[href="#preview"]');
    if (link) choose(link.hash);
  });
  panels.forEach((panel, index) => {
    const player = videos[index];
    const chapters = Array.from(panel.querySelectorAll('[data-scene]'));
    if (!player.canPlayType('video/mp4') || !chapters.length) return;
    let pending = null;
    let active = chapters[0];
    const highlight = time => {
      const current = chapters.reduce((match, link) => Number(link.dataset.scene) <= time ? link : match, chapters[0]);
      if (current === active) return;
      active.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'true');
      active = current;
    };
    player.addEventListener('loadedmetadata', () => {
      if (pending !== null) player.currentTime = pending;
      pending = null;
    });
    player.addEventListener('timeupdate', () => highlight(pending ?? player.currentTime));
    player.addEventListener('play', () => {
      if (panel.hidden) player.pause();
      else videos.forEach(other => { if (other !== player) other.pause(); });
    });
    chapters.forEach(link => link.addEventListener('click', event => {
      if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || player.error) return;
      event.preventDefault();
      const start = Number(link.dataset.scene);
      highlight(start);
      if (player.readyState >= 1) player.currentTime = start;
      else pending = start;
      const task = player.play();
      if (task) task.catch(() => { if (player.error && !panel.hidden) location.href = link.href; });
      const rect = player.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > innerHeight) player.scrollIntoView({block: 'center', behavior: 'instant'});
    }));
  });
})();
