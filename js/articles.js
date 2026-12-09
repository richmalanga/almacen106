(() => {
  const articles = [
    {
      title: '¿Qué diferencia hay entre MP3, WAV y FLAC?',
      tag: 'A106 / GUÍA',
      paragraphs: [
        'MP3 reduce el tamaño del archivo descartando parte de la información de audio; es práctico para compartir y escuchar música. WAV suele guardar audio PCM sin comprimir, con archivos más grandes. FLAC comprime el audio sin perder información, así que conserva la calidad original ocupando menos espacio que WAV. En resumen: MP3 ahorra más espacio; WAV y FLAC conservan el audio sin pérdida.'
      ]
    },
    {
      title: '¿Qué hay detrás de tu canción favorita?',
      tag: 'A106 / SONIDO',
      paragraphs: [
        'Una canción suele comenzar con una idea, una melodía o un ritmo. Después se escriben y arreglan sus partes, se graban las voces y los instrumentos, y se mezclan y masterizan para equilibrar el sonido. Para publicarla, el artista o su equipo la entrega a una distribuidora digital, que la envía a plataformas como Spotify y Apple Music junto con la portada y los créditos.'
      ]
    },
    {
      title: '¿Qué sucede detrás del micrófono?',
      tag: 'A106 / CABINA',
      paragraphs: [
        'Antes de cada programa se prepara una pauta, se revisa el audio y se organiza la música. Durante la transmisión, quien conduce enlaza las ideas y cuida el ritmo del espacio. La cabina combina planeación y momentos espontáneos.'
      ]
    },
    {
      title: '¿Qué hace especial a una sesión?',
      tag: 'A106 / ARCHIVO',
      paragraphs: [
        'Una sesión reúne a músicos y audiencia alrededor de una interpretación. Cada toma conserva detalles propios del momento: los arreglos, la energía y la interacción entre quienes tocan. Por eso una sesión puede sonar diferente a la versión de estudio.'
      ]
    }
  ];

  const cards = document.querySelectorAll('#sabias-que .article-card');
  if (!cards.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'article-modal';
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <article class="article-modal-card" role="dialog" aria-modal="true" aria-labelledby="article-modal-title" tabindex="-1">
      <button class="article-modal-close" type="button" aria-label="Cerrar artículo">×</button>
      <span class="article-modal-tag"></span>
      <h2 class="article-modal-title" id="article-modal-title"></h2>
      <div class="article-modal-content"></div>
    </article>`;
  document.body.append(overlay);

  const dialog = overlay.querySelector('.article-modal-card');
  const closeButton = overlay.querySelector('.article-modal-close');
  const tag = overlay.querySelector('.article-modal-tag');
  const title = overlay.querySelector('.article-modal-title');
  const content = overlay.querySelector('.article-modal-content');
  let returnFocus = null;

  function closeModal() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('article-modal-open');
    if (returnFocus) returnFocus.focus();
    returnFocus = null;
  }

  function openModal(article, trigger) {
    if (!article) return;
    returnFocus = trigger;
    tag.textContent = article.tag;
    title.textContent = article.title;
    content.replaceChildren(...article.paragraphs.map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('article-modal-open');
    closeButton.focus();
  }

  cards.forEach((card, index) => {
    const summary = card.querySelector('summary');
    summary.addEventListener('click', event => {
      event.preventDefault();
      openModal(articles[index], summary);
    });
  });

  closeButton.addEventListener('click', closeModal);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !overlay.hidden) closeModal();
  });
})();
