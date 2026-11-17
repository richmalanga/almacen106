/* ====== Spotify y YouTube ====== */
function llenar(el, ids, crear, aviso) {
  el.innerHTML = ids.length ? ids.map(crear).join('') : `<div class="ph">${aviso}</div>`;
}
llenar($('#spotify'), CONFIG.spotify,
  id => `<iframe loading="lazy" height="352" allow="encrypted-media" title="Playlist de Spotify" src="https://open.spotify.com/embed/playlist/${id}"></iframe>`,
  'Agrega los ID de tus playlists en CONFIG.spotify');
llenar($('#youtube'), CONFIG.youtube,
  id => `<iframe class="yt" loading="lazy" allowfullscreen title="Sesión en video" src="https://www.youtube-nocookie.com/embed/${id}"></iframe>`,
  'Agrega los ID de tus videos en CONFIG.youtube');
