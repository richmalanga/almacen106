/* ====== Reproductor ====== */
const pl = $('#player'), btn = $('#play'), msg = $('#msg'), audio = new Audio();
audio.preload = 'none';
audio.volume = .8;

function setTrack(artist, title) {
  $('#artist').textContent = artist;
  $('#title').textContent = title;
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title, artist, album: CONFIG.name });
  }
}

btn.addEventListener('click', () => {
  msg.textContent = '';
  if (audio.paused) {
    msg.textContent = 'Conectando…';
    audio.src = CONFIG.streamUrl;
    audio.play().catch(() => { msg.textContent = 'No se pudo conectar con la transmisión. Intenta de nuevo.'; });
  } else {
    audio.pause();
    audio.removeAttribute('src'); // corta la descarga del stream en vivo
    audio.load();
  }
});
audio.addEventListener('playing', () => { pl.classList.add('on'); btn.setAttribute('aria-label', 'Pausar'); msg.textContent = ''; });
audio.addEventListener('pause', () => { pl.classList.remove('on'); btn.setAttribute('aria-label', 'Reproducir'); });
audio.addEventListener('error', () => {
  if (audio.getAttribute('src')) msg.textContent = 'La transmisión no responde. Revisa la URL del stream en CONFIG.';
});
$('#vol').addEventListener('input', e => { audio.volume = e.target.value; });

async function poll() {
  if (!CONFIG.nowPlayingUrl) return;
  try {
    const d = await (await fetch(CONFIG.nowPlayingUrl)).json();
    const s = d.now_playing.song;
    setTrack(s.artist, s.title);
  } catch (e) { /* si falla, se conserva el último dato */ }
}
poll();
setInterval(poll, 15000);
