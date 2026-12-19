(() => {
    const dialog = document.querySelector('#film-dialog');
    const select = selector => dialog.querySelector(selector);
    const read = id => JSON.parse(document.getElementById(id).textContent);
    const catalog = read('film-catalog');
    for (const movie of read('cinema-data')) {
        const key = movie.year + '|' + movie.title;
        catalog[key] = { ...catalog[key], ...movie };
    }

    // Give each movie card a keyboard-accessible title button.
    const year = location.pathname.match(/cinema-watchlist\/(\d+)/)?.[1];
    for (const row of document.querySelectorAll('.movie-card, .featured-movie')) {
        const title = row.querySelector('h2');
        if (!row.dataset.film) row.dataset.film = year + '|' + title.textContent.trim();
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'film-link';
        button.setAttribute('aria-haspopup', 'dialog');
        button.textContent = title.textContent;
        title.replaceChildren(button);
    }

    let portraits;
    function attributionLink(label, url) {
        const a = document.createElement('a');
        a.href = url;
        a.textContent = label;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return a;
    }

    async function showCast(cast = []) {
        const grid = select('.cast-grid');
        const credits = select('.cast-credits');
        const sources = credits.querySelector('div');
        grid.replaceChildren();
        sources.replaceChildren();
        credits.open = false;
        credits.hidden = true;
        select('.film-cast').hidden = !cast.length;
        if (!cast.length) return;

        const members = cast.map(name => {
            const member = document.createElement('div');
            const face = document.createElement('span');
            face.className = 'cast-face';
            face.setAttribute('aria-hidden', 'true');
            face.textContent = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('');
            member.append(face, name);
            grid.append(member);
            return { name, face };
        });

        // Fetch the shared credits once, and request only the open film's photos.
        portraits ??= fetch('/assets/cast-photos.json').then(response => {
            if (!response.ok) throw new Error('Portraits unavailable');
            return response.json();
        }).catch(() => { portraits = null; return {}; });
        const photos = await portraits;
        if (!dialog.open || !members[0].face.isConnected) return;
        for (const { name, face } of members) {
            const photo = photos[name];
            if (!photo?.image) continue;
            const image = new Image(120, 120);
            image.alt = '';
            image.referrerPolicy = 'no-referrer';
            image.onload = () => face.replaceChildren(image);
            image.src = photo.image;
            const credit = document.createElement('p');
            const license = photo.url ? attributionLink(photo.license, photo.url) : photo.license;
            credit.append(attributionLink(name, photo.source), ' — ', photo.author, ' · ', license);
            sources.append(credit);
            credits.hidden = false;
        }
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
        const date = film.notes?.replace(/^Watched /, 'Watched: ') || row.querySelector('.movie-date')?.textContent;
        const log = select('.film-log');
        if (row.closest('.movie-grid')) {
            log.textContent = date || '';
        } else {
            const score = document.createElement('b');
            score.textContent = film.rating ? 'My rating: ' + film.rating : 'Unrated';
            log.replaceChildren(score, date ? ' · ' + date : '');
        }
        select('.film-summary').textContent = film.summary || '';
        const credits = select('dl');
        credits.replaceChildren();
        if (film.director?.length) {
            const dt = document.createElement('dt');
            dt.textContent = 'Director';
            const dd = document.createElement('dd');
            dd.textContent = film.director.join(', ');
            credits.append(dt, dd);
        }
        const actions = select('.film-actions');
        actions.replaceChildren();
        function link(text, href, icon) {
            const a = document.createElement('a');
            if (icon) a.append(document.getElementById(icon).content.cloneNode(true));
            a.append(text);
            a.href = href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            actions.append(a);
        }
        if (film.trailer) link('▶ Trailer', 'https://www.youtube.com/watch?v=' + film.trailer);
        else link('Find trailer', 'https://www.youtube.com/results?search_query=' + query + '+official+trailer');
        link('IMDb ↗', 'https://www.imdb.com/' + (film.imdb ? 'title/' + film.imdb + '/' : 'find/?q=' + query), 'imdb-icon');
        const path = /^m\/[a-z0-9_-]+$/i.test(film.rottenTomatoes)
            ? film.rottenTomatoes : 'search?search=' + encodeURIComponent(title);
        link('Rotten Tomatoes ↗', 'https://www.rottentomatoes.com/' + path, 'tomato-icon');
        dialog.showModal();
        showCast(film.cast);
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
