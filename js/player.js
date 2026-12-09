/* Reproductor local en modo transmisión simulada */
const pl = $('#player'), btn = $('#play'), msg = $('#msg'), audio = new Audio();
audio.preload = 'metadata';
audio.loop = true;
audio.volume = 0.8;
audio.src = CONFIG.streamUrl;

function setTrack(artist, title) {
  const artistEl = $('#artist'), titleEl = $('#title');
  if (artistEl) artistEl.textContent = artist;
  if (titleEl) titleEl.textContent = title;
  if ('mediaSession' in navigator && 'MediaMetadata' in window) {
    navigator.mediaSession.metadata = new MediaMetadata({ title, artist, album: CONFIG.name });
  }
}

btn.addEventListener('click', async () => {
  msg.textContent = '';
  if (audio.paused) {
    msg.textContent = 'Conectando…';
    try { await audio.play(); }
    catch { msg.textContent = 'No se pudo reproducir el audio. Intenta de nuevo.'; }
  } else {
    audio.pause();
  }
});

audio.addEventListener('playing', () => {
  pl.classList.add('on');
  btn.setAttribute('aria-label', 'Pausar');
  msg.textContent = 'Al aire · transmisión simulada';
});
audio.addEventListener('pause', () => {
  pl.classList.remove('on');
  btn.setAttribute('aria-label', 'Reproducir');
  msg.textContent = 'Transmisión pausada';
});
audio.addEventListener('error', () => {
  msg.textContent = 'No se pudo cargar el archivo de audio.';
});
$('#vol').addEventListener('input', e => { audio.volume = Number(e.target.value); });
setTrack('Almacén 106 · En directo', 'Transmisión en vivo');
