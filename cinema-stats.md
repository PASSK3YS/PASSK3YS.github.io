---
layout: default
title: Cinema Stats
permalink: /cinema-stats/
---

<style>
#cinema { font: .86rem/1.55 'JetBrains Mono', monospace; overflow-wrap: anywhere; color: var(--text); }
#cinema * { box-sizing: border-box; }
#cinema nav, #cinema header { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; margin-bottom: 18px; }
#cinema a, #cinema small { color: var(--text-muted); font-size: .78rem; }
#cinema a:hover, #cinema h2, #cinema strong { color: var(--accent); }
#cinema strong { margin-right: auto; }
#cinema select, #cinema button {
    border: 1px solid var(--border); background: var(--bg-solid); font: inherit;
    border-radius: 5px; padding: 7px 10px; color: inherit; cursor: pointer;
}
#cinema section {
    background: var(--nav-bg); border: 1px solid var(--border); border-radius: 7px;
    padding: clamp(14px, 3vw, 22px); margin: 18px 0;
}
#cinema h2 { font-weight: bold; font-family: inherit; font-size: .94rem; margin: 0 0 12px; }
#cinema small { display: block; margin: -4px 0 12px; }
#metrics { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 18px; margin: 0; }
#metrics dt { text-transform: uppercase; letter-spacing: .06em; color: var(--text-muted); font-size: .7rem; }
#metrics dd { margin: 3px 0 0; font-size: 1.45rem; font-weight: bold; }
#cinema summary {
    display: grid; grid-template-columns: 13ch minmax(0,1fr) 8ch 10ch;
    align-items: center; gap: 12px; cursor: pointer; padding: 8px 0; font-size: .8rem;
}
#cinema summary::-webkit-details-marker { display: none; }
#cinema summary:hover, #cinema details[open] summary { color: var(--accent); }
#cinema summary span:first-child::before { content: '+ '; color: var(--accent); }
#cinema details[open] summary span:first-child::before { content: '− '; }
#cinema summary span:last-child { color: var(--text-muted); }
#cinema summary span { text-align: right; }
#cinema summary span:first-child { text-align: left; }
#cinema .track { background: var(--border); height: 10px; border-radius: 3px; }
#cinema .fill { display: block; height: 100%; background: var(--accent); border-radius: inherit; }
#cinema ol { padding: 0; margin: 0; }
#cinema li {
    display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 2px 14px;
    border-top: 1px dashed var(--border); padding: 10px 0; align-items: center;
}
#cinema li small { margin: 0; grid-column: 1 / -1; }
#cinema :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (max-width: 680px) {
    #metrics { grid-template-columns: repeat(2,minmax(0,1fr)); }
    #cinema summary { grid-template-columns: 1fr auto auto; gap: 6px 10px; font-size: .74rem; }
    #cinema .track { grid-column: 1 / -1; grid-row: 2; height: 7px; }
    #cinema strong { width: 100%; }
}
</style>

{% assign movies = site.data["movie-ratings"] %}
<div id="cinema">
    <nav aria-label="Cinema">
        <a href="/cinema-watchlist/{{ movies.first.year }}/">← cd /cinema/</a>
        <a href="/cinema-movie-ratings/">[ratings]</a>
    </nav>
    <header>
        <strong>$ cinema-stats</strong>
        <select id="years" aria-label="Watch year"><option value="">All years</option></select>
        <select id="genres" aria-label="Genre"><option value="">All genres</option></select>
        <button type="button" id="reset-stats">Reset</button>
    </header>
    <section aria-live="polite">
        <dl id="metrics"></dl>
        <div id="no-films" hidden>No rated films match these filters.</div>
    </section>
    <div id="charts">
        <section>
            <h2 id="period-title">$ cinema --by-year</h2>
            <small>Bars show the average out of 10. Select a row to see its films.</small>
            <div id="periods"></div>
        </section>
        <section>
            <h2>$ cinema --ratings</h2>
            <small>Share of films at each score</small>
            <div id="scores"></div>
        </section>
        <section>
            <h2>$ cinema --genres</h2>
            <small>Share of films in each genre. A film can appear in multiple genres.</small>
            <div id="breakdown"></div>
        </section>
        <section>
            <h2>$ cinema --top-rated</h2>
            <div id="leaders"></div>
        </section>
    </div>
    <noscript>Enable JavaScript for the interactive charts or open the ratings table.</noscript>
</div>
<script type="application/json" id="cinema-data">{{ movies | jsonify | replace: '</', '<\/' }}</script>
<script src="/assets/cinema-stats.js" defer></script>
