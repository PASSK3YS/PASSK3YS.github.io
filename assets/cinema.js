(() => {
    const root = document.querySelector('.cinema');
    const grid = root.querySelector('.movie-grid');
    const list = grid || root.querySelector('.cinema-ratings');
    const search = root.querySelector('input[type=search]');
    const year = root.querySelector('#year-filter');
    const genre = root.querySelector('#genre-filter');
    const sort = root.querySelector('#cinema-sort');
    const status = root.querySelector('.cinema-status');
    const clear = status.querySelector('button');
    const feature = root.querySelector('.cinema-feature');

    // The shared film dialog already includes the ratings for all years.
    const ratings = new Map();
    if (grid) {
        const data = document.getElementById('cinema-data');
        for (const film of JSON.parse(data?.textContent || '[]')) {
            ratings.set(film.year + '|' + film.title, film.rating);
        }
    }

    const films = Array.from(list.children, (row, index) => {
        const title = row.querySelector('.movie-title').textContent.trim();
        const genres = row.querySelector('.movie-genres').textContent.trim().split(' · ');
        const rating = grid ? ratings.get(row.dataset.film) : row.querySelector('strong').textContent;
        if (grid) {
            const image = row.querySelector('img');
            const poster = document.createElement('div');
            poster.className = 'cinema-poster';
            image.before(poster);
            poster.append(image);
            image.alt = '';
            function unavailable() {
                image.hidden = true;
                poster.classList.add('no-poster');
            }
            image.addEventListener('error', unavailable);
            if (image.complete && !image.naturalWidth) unavailable();

            if (rating) {
                const line = document.createElement('p');
                line.className = 'personal-rating';
                const score = document.createElement('strong');
                score.textContent = rating;
                line.append('My rating: ', score);
                row.querySelector('.movie-title').after(line);
            }
        }
        return { row, title, genres, index, score: parseFloat(rating) };
    });

    const genres = new Set(films.flatMap(film => film.genres).filter(Boolean));
    [...genres].sort().forEach(name => genre.add(new Option(name, name)));

    function filter() {
        const query = search.value.trim().toLowerCase();
        const active = Boolean(query || genre.value || year?.value);
        let count = 0;
        for (const film of films) {
            film.row.hidden = !film.title.toLowerCase().includes(query)
                || Boolean(genre.value && !film.genres.includes(genre.value))
                || Boolean(year?.value && film.row.dataset.year !== year.value);
            if (!film.row.hidden) count++;
        }
        const total = active ? count + ' of ' + films.length : films.length;
        status.querySelector('output').textContent = total + (grid ? ' watched' : ' ratings');
        clear.hidden = !active;
        root.querySelector('.cinema-empty').hidden = count > 0;
        if (feature) feature.hidden = active;
    }

    function reorder() {
        // The source lists run newest first, including dates with abbreviated months.
        const sorted = [...films].sort((a, b) => {
            if (sort.value === 'title') return a.title.localeCompare(b.title, 'en');
            if (sort.value === 'oldest') return b.index - a.index;
            if (sort.value === 'high' || sort.value === 'low') {
                if (Number.isNaN(a.score) || Number.isNaN(b.score)) {
                    return Number(Number.isNaN(a.score)) - Number(Number.isNaN(b.score));
                }
                return sort.value === 'high' ? b.score - a.score : a.score - b.score;
            }
            return a.index - b.index;
        });
        list.append(...sorted.map(film => film.row));
    }

    const views = root.querySelectorAll('.cinema-views button');
    views.forEach((button, index) => button.addEventListener('click', () => {
        grid.classList.toggle('compact', index === 1);
        views.forEach(view => view.setAttribute('aria-pressed', String(view === button)));
    }));
    clear.addEventListener('click', () => {
        search.value = genre.value = '';
        if (year) year.value = '';
        filter();
        search.focus();
    });
    search.addEventListener('input', filter);
    genre.addEventListener('change', filter);
    year?.addEventListener('change', filter);
    sort.addEventListener('change', reorder);
    root.querySelector('.cinema-controls').hidden = status.hidden = false;
    filter();
    if (sort.value !== 'newest') reorder();
})();
