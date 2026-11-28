    // Menu acessível para celular e animações discretas, respeitando a preferência por movimento reduzido.
    const menuButton = document.querySelector('.menu-toggle');
    const menu = document.querySelector('#menu-principal');
    menuButton.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
    }));
    document.querySelector('#year').textContent = new Date().getFullYear();
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    } else {
      document.querySelectorAll('[data-reveal]').forEach(element => element.classList.add('is-visible'));
    }

    // Instagram: carrega as publicações mais recentes de um feed JSON (data-feed-url).
    // Sem URL, ou se a requisição falhar, as capas estáticas acima continuam valendo.
    (async function loadInstagramFeed() {
      const track = document.querySelector('#instagram-track');
      const url = track && track.dataset.feedUrl;
      if (!url) return;
      const max = parseInt(track.dataset.maxPosts, 10) || 9;
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const json = await response.json();
        // Aceita o formato do Behold ({posts:[...]}) e o da API do Instagram ({data:[...]}).
        const raw = Array.isArray(json) ? json : (json.posts || json.data || []);
        const posts = raw.map(item => {
          const type = String(item.mediaType || item.media_type || '').toUpperCase();
          const isVideo = type === 'VIDEO';
          const image = (item.sizes && item.sizes.medium && item.sizes.medium.mediaUrl)
            || (isVideo ? (item.thumbnailUrl || item.thumbnail_url) : (item.mediaUrl || item.media_url))
            || item.thumbnailUrl || item.thumbnail_url;
          return { link: item.permalink, image, caption: item.caption || '', type };
        }).filter(post => post.link && post.image && /^https:\/\/(www\.)?instagram\.com\//.test(post.link)).slice(0, max);
        if (!posts.length) throw new Error('feed vazio');

        const fragment = document.createDocumentFragment();
        posts.forEach(post => {
          const a = document.createElement('a');
          a.className = 'instagram-post is-live';
          a.href = post.link;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.setAttribute('aria-label', 'Abrir publicação no Instagram');
          const img = document.createElement('img');
          img.src = post.image;
          img.alt = post.caption ? post.caption.slice(0, 120) : 'Publicação do Instagram';
          img.loading = 'lazy';
          img.decoding = 'async';
          img.referrerPolicy = 'no-referrer';
          a.appendChild(img);
          if (post.type === 'VIDEO') {
            const badge = document.createElement('span');
            badge.className = 'ig-badge';
            badge.textContent = 'Vídeo';
            a.appendChild(badge);
          }
          fragment.appendChild(a);
        });
        track.replaceChildren(fragment);
      } catch (error) {
        console.warn('Feed do Instagram indisponível; mantendo capas estáticas.', error);
      }
    })();
