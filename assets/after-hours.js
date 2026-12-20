(() => {
  const box = document.getElementById('after-hours');
  if (!box) return;
  const list = box.querySelector('.ah-scenes');
  const links = Array.from(list.querySelectorAll('a'));
  const frame = box.querySelector('.ah-frame');
  const img = frame.querySelector('img');
  const counter = box.querySelector('figcaption strong');
  const note = box.querySelector('figcaption span');
  let chosen = 0;
  function show(n, focus = false) {
    chosen = (n + links.length) % links.length;
    const link = links[chosen];
    for (const row of links) row.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    const r = link.getBoundingClientRect(), l = list.getBoundingClientRect();
    if (r.left < l.left || r.right > l.right) list.scrollLeft += r.left - l.left - (l.width - r.width) / 2;
    img.src = frame.href = link.href;
    img.alt = link.dataset.alt;
    counter.textContent = String(chosen + 1).padStart(2, '0') + ' / 08';
    note.textContent = link.dataset.caption;
    if (focus) link.focus({preventScroll:true});
  }
  links.forEach((link, index) => {
    link.addEventListener('click', e => {
      if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(index);
    });
    link.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      show(e.key === 'Home' ? 0 : e.key === 'End' ? links.length - 1 : index + (e.key === 'ArrowRight' ? 1 : -1), true);
    });
  });
  const stage = document.createElement('div');
  stage.className = 'ah-stage';
  frame.before(stage);
  stage.append(frame);
  const de = document.documentElement.lang === 'de';
  for (const dir of [-1, 1]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ah-step';
    button.textContent = dir < 0 ? '‹' : '›';
    button.setAttribute('aria-label', dir < 0 ? (de ? 'Vorheriges Bild' : 'Previous image') : (de ? 'Nächstes Bild' : 'Next image'));
    button.addEventListener('click', () => show(chosen + dir));
    if (dir < 0) stage.prepend(button); else stage.append(button);
  }
  let start, moved;
  frame.addEventListener('pointerdown', e => { start = e.clientX; moved = false; });
  frame.addEventListener('pointercancel', () => { start = undefined; });
  frame.addEventListener('pointerup', e => {
    if (start === undefined || Math.abs(start - e.clientX) < 38) return;
    moved = true;
    show(chosen + (e.clientX < start ? 1 : -1));
    start = undefined;
  });
  frame.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });
})();
