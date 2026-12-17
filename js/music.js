// Music page player (design only: there's no audio yet).
// Clicking a song, or Previous / Next, moves the highlight so the player feels alive.
(() => {
  const player = document.querySelector('[data-player]');
  if (!player) return;
  const tracks = [...player.querySelectorAll('.track')];
  let current = Math.max(0, tracks.findIndex((t) => t.classList.contains('is-active')));

  function select(i) {
    current = (i + tracks.length) % tracks.length;
    tracks.forEach((t, n) => {
      const on = n === current;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
    const scale = window.gdSound?.SCALE;  // same playful blip as the menu, once sound is unlocked
    if (scale) window.gdSound.bloop(scale[current % scale.length]);
  }

  tracks.forEach((t, i) => t.addEventListener('click', () => select(i)));
  player.querySelector('[data-player-prev]')?.addEventListener('click', () => select(current - 1));
  player.querySelector('[data-player-next]')?.addEventListener('click', () => select(current + 1));
})();
