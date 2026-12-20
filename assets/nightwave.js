(() => {
  const panel = document.getElementById('radio');
  if (!panel) return;
  const audio = panel.querySelector('audio');
  const label = panel.querySelector('#fm-title');
  const rows = [...panel.querySelectorAll('.fm-row')];
  const fallback = panel.querySelector('#fm-fallback');
  if (!audio || !audio.canPlayType('audio/mpeg')) return;
  let active = rows[0], generation = 0;
  function showState() {
    const playing = !audio.paused && !audio.ended;
    panel.classList.toggle('is-playing', playing);
    rows.forEach(row => {
      const chosen = row === active, pause = chosen && playing;
      if (chosen) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
      const action = document.documentElement.lang === 'de' ?
        (pause ? 'Pause' : 'Abspielen') : (pause ? 'Pause' : 'Play');
      row.setAttribute('aria-label', action + ' · ' + row.dataset.trackname + ' · ' + row.querySelector('small').textContent);
    });
  }
  rows.forEach(row => row.addEventListener('click', event => {
    if (event.button || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
    event.preventDefault();
    const id = ++generation;
    if (active === row && !audio.paused) { audio.pause(); return; }
    fallback.hidden = true;
    if (active !== row || audio.error) {
      active = row;
      label.textContent = row.dataset.trackname;
      audio.src = fallback.href = row.href;
    }
    const play = audio.play();
    if (play) play.catch(err => {
      if (id === generation && err.name !== 'AbortError') fallback.hidden = false;
    });
    showState();
  }));
  for (const event of ['play','pause','ended','error']) audio.addEventListener(event, showState);
  audio.addEventListener('error', () => { fallback.hidden = false; });
  const videos = [...document.querySelectorAll('video')];
  audio.addEventListener('play', () => videos.forEach(v => v.pause()));
  videos.forEach(v => v.addEventListener('play', () => audio.pause()));
  showState();
})();
