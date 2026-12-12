(() => {
  const player = document.getElementById('tour-video');
  const links = Array.from(document.querySelectorAll('#track-scenes [data-scene]'));
  if (!player || !player.canPlayType('video/mp4') || !links.length) return;
  let pending = null;
  let active = links[0];
  function select(time) {
    const current = links.reduce((match, link) => Number(link.dataset.scene) <= time ? link : match, links[0]);
    if (current === active) return;
    active.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'true');
    active = current;
  }
  player.addEventListener('loadedmetadata', () => {
    if (pending !== null) player.currentTime = pending;
    pending = null;
  });
  player.addEventListener('timeupdate', () => select(pending ?? player.currentTime));
  links.forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || player.error) return;
    event.preventDefault();
    const start = Number(link.dataset.scene);
    select(start);
    if (player.readyState >= 1) player.currentTime = start;
    else pending = start;
    const play = player.play();
    if (play) play.catch(() => { if (player.error) window.location.href = link.href; });
    const bounds = player.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      player.scrollIntoView({block: 'center', behavior: 'instant'});
    }
  }));
})();
