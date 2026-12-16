(() => {
    const byId = id => document.getElementById(id);
    const year = byId('years');
    const genre = byId('genres');
    const movies = JSON.parse(byId('cinema-data').textContent).map(movie => ({
        ...movie,
        genres: movie.genres || [],
        score: parseFloat(movie.rating),
        month: movie.notes.split(' ')[2]
    }));
    const years = [...new Set(movies.map(m => m.year))].sort((a,b) => b - a);
    const genres = [...new Set(movies.flatMap(m => m.genres))].sort();
    const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
    years.forEach(y => year.add(new Option(y, y)));
    genres.forEach(g => genre.add(new Option(g, g)));

    function element(tag, text, className) {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        if (className) node.className = className;
        return node;
    }

    function filmList(films) {
        const list = element('ol');
        for (const film of films) {
            const item = element('li');
            const title = element('button', film.title, 'film-link');
            title.type = 'button';
            title.dataset.film = film.year + '|' + film.title;
            title.setAttribute('aria-haspopup', 'dialog');
            item.append(title, element('span', film.rating),
                element('small', [film.notes, ...film.genres].join(' · ')));
            list.append(item);
        }
        return list;
    }

    const average = films => films.reduce((sum, film) => sum + film.score, 0) / films.length;

    function bar(label, films, percent, metric) {
        const details = element('details');
        const row = element('summary');
        const track = element('i', '', 'track');
        const fill = element('i', '', 'fill');
        fill.style.width = percent + '%';
        track.append(fill);
        row.append(element('span', label), track, element('span', metric),
            element('span', films.length + (films.length === 1 ? ' film' : ' films')));
        details.append(row, filmList(films));
        return details;
    }

    function render() {
        const films = movies.filter(m => (!year.value || String(m.year) === year.value)
            && (!genre.value || m.genres.includes(genre.value)));
        const total = films.length;
        const metrics = byId('metrics');
        metrics.replaceChildren();
        byId('no-films').hidden = total > 0;
        byId('charts').hidden = !total;
        if (!total) return;

        const ranked = [...films].sort((a,b) => b.score - a.score);
        const median = (ranked[Math.floor(total / 2)].score + ranked[Math.floor((total - 1) / 2)].score) / 2;
        for (const [label, value] of [
            ['Films rated', total], ['Average /10', average(films).toFixed(2)],
            ['Median /10', median], ['Rated 8+', films.filter(m => m.score >= 8).length]
        ]) {
            const stat = element('div');
            stat.append(element('dt', label), element('dd', value));
            metrics.append(stat);
        }

        byId('period-title').textContent = year.value ? '$ cinema --by-month' : '$ cinema --by-year';
        const periods = byId('periods');
        periods.replaceChildren();
        for (const period of year.value ? months : years) {
            const group = films.filter(m => (year.value ? m.month : m.year) === period);
            if (!group.length) continue;
            const mean = average(group);
            periods.append(bar(period, group, mean * 10, mean.toFixed(2) + '/10'));
        }

        function shareBar([label, group]) {
            const percent = group.length / total * 100;
            return bar(label, group, percent, percent.toFixed(1) + '%');
        }
        const scores = [...new Set(ranked.map(m => m.score))];
        byId('scores').replaceChildren(...scores.map(score =>
            shareBar([score + '/10', films.filter(m => m.score === score)])));
        const groups = genres.map(g => [g, films.filter(m => m.genres.includes(g))])
            .filter(([, group]) => group.length)
            .sort((a,b) => b[1].length - a[1].length);
        byId('breakdown').replaceChildren(...groups.map(shareBar));
        byId('leaders').replaceChildren(filmList(ranked.filter(m => m.score === ranked[0].score)));
    }

    year.onchange = genre.onchange = render;
    byId('reset-stats').onclick = () => {
        year.value = genre.value = '';
        render();
    };
    render();
})();
