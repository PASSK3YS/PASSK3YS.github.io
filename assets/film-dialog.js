(() => {
    const dialog = document.querySelector('#film-dialog');
    const select = selector => dialog.querySelector(selector);
    const read = id => JSON.parse(document.getElementById(id).textContent);
    const catalog = read('film-catalog');
    for (const movie of read('cinema-data')) {
        const key = movie.year + '|' + movie.title;
        catalog[key] = { ...catalog[key], ...movie };
    }

    // Keep cards and table rows semantic. Their title buttons provide keyboard access.
    const year = location.pathname.match(/cinema-watchlist\/(\d+)/)?.[1];
    for (const row of document.querySelectorAll('.movie-card, .featured-movie, .movie-row')) {
        const title = row.querySelector('h2, td');
        if (!row.dataset.film) row.dataset.film = year + '|' + title.textContent.trim();
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'film-link';
        button.setAttribute('aria-haspopup', 'dialog');
        button.textContent = title.textContent;
        title.replaceChildren(button);
    }

    function show(row) {
        const key = row.dataset.film;
        const film = catalog[key] || {};
        const title = film.title || key.slice(key.indexOf('|') + 1);
        const query = encodeURIComponent(title + ' ' + (film.release || ''));
        const cover = select('.film-cover');
        cover.textContent = title;
        const poster = row.querySelector('img')?.src || film.poster;
        if (poster && /^https:\/\//.test(poster)) {
            const img = new Image();
            img.alt = '';
            img.onerror = () => { if (cover.contains(img)) cover.textContent = title; };
            img.src = poster;
            cover.replaceChildren(img);
        }
        select('h2').textContent = title;
        const duration = film.minutes && Math.floor(film.minutes / 60) + 'h ' + film.minutes % 60 + 'm';
        select('.film-meta').textContent = [film.release, duration, ...(film.genres || [])].filter(Boolean).join(' · ');
        const score = document.createElement('b');
        score.textContent = film.rating || 'Unrated';
        const date = film.notes || row.querySelector('.movie-date')?.textContent;
        select('.film-log').replaceChildren(score, date ? ' · ' + date : '');
        select('.film-summary').textContent = film.summary || '';
        const credits = select('dl');
        credits.replaceChildren();
        for (const [label, names] of [['Director', film.director], ['Cast', film.cast]]) {
            if (!names?.length) continue;
            const dt = document.createElement('dt');
            dt.textContent = label;
            const dd = document.createElement('dd');
            dd.textContent = names.join(', ');
            credits.append(dt, dd);
        }
        const actions = select('.film-actions');
        actions.replaceChildren();
        function link(text, href) {
            const a = document.createElement('a');
            a.textContent = text;
            a.href = href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            actions.append(a);
        }
        if (film.trailer) link('▶ Trailer', 'https://www.youtube.com/watch?v=' + film.trailer);
        else link('Find trailer', 'https://www.youtube.com/results?search_query=' + query + '+official+trailer');
        link('IMDb ↗', 'https://www.imdb.com/' + (film.imdb ? 'title/' + film.imdb + '/' : 'find/?q=' + query));
        link('TMDB ↗', 'https://www.themoviedb.org/' + (film.tmdb ? 'movie/' + film.tmdb : 'search/movie?query=' + query));
        dialog.showModal();
        dialog.scrollTop = 0;
    }

    document.addEventListener('click', event => {
        const row = event.target.closest('[data-film]');
        if (row && !window.getSelection().toString()) show(row);
        if (event.target === dialog) {
            const box = dialog.getBoundingClientRect();
            if (event.clientX < box.left || event.clientX > box.right ||
                event.clientY < box.top || event.clientY > box.bottom) dialog.close();
        }
    });
})();
