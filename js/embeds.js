function llenar(el, ids, crear, aviso) {
  if (!el) return;
  el.innerHTML = ids.length ? ids.map(crear).join('') : `<div class="ph">${aviso}</div>`;
}

llenar($('#spotify'), CONFIG.spotify,
  id => `<iframe loading="lazy" height="352" allow="encrypted-media" title="Playlist de Spotify" src="https://open.spotify.com/embed/playlist/${id}"></iframe>`,
  'Agrega los ID de tus playlists en CONFIG.spotify');

llenar($('#youtube'), CONFIG.youtube,
  id => `<a class="youtube-card" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Ver sesión en YouTube">
    <img loading="lazy" src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="Vista previa de la sesión en YouTube">
    <span class="yt-play" aria-hidden="true"></span>
  </a>`,
  'Agrega los ID de tus videos en CONFIG.youtube');
