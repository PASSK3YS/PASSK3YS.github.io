---
layout: default
title: About
---

<div class="output about-output tline">
    <div class="bio-frame">
        <img src="https://files.horizon.pics/e3915a41-a35d-4f53-8041-df90f652947a?a=480&region=eu-central&mime1=image&mime2=jpeg" alt="Kieran">
    </div>
    <div class="about-text">
        <p>Hi, I'm Kieran<span class="term-cursor"></span></p>
        <p>Welcome to my personal website. Overall swell guy, avid beer drinker &amp; privacy advocate.</p>
        <p>Hobbies include playing video games, watching wrestling &amp; photography.</p>
        <p class="dim">Server admin / moderator for <a href="https://standardnotes.com" target="_blank">Standard Notes</a> &amp; <a href="https://proton.me" target="_blank">Proton</a>.</p>
    </div>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">now</span></span>
    </div>
    <a class="tr" href="/now/">
        <span class="tr-k">[status]</span>
        <span class="tr-v">What I'm doing now &rarr;</span>
    </a>
    <div class="np" id="np-card">
        <div class="np-bg" id="np-bg"></div>
        <div class="np-inner">
            <div class="art" id="np-art"></div>
            <div>
                <div class="np-status" id="np-status">LOADING</div>
                <div class="np-title" id="np-title">&nbsp;</div>
                <div class="np-artist" id="np-artist">&nbsp;</div>
            </div>
        </div>
    </div>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">latest-post</span></span>
    </div>
    <a class="tr" href="#" id="latest-blog-link">
        <span class="tr-k">[blog]</span>
        <span class="tr-v" id="latest-blog-container">Loading latest...</span>
    </a>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">latest-cinema-watch</span></span>
    </div>
    <a class="tr" href="/cinema-watchlist/2026/" id="latest-movie-link">
        <span class="tr-k">[film]</span>
        <span class="tr-v" id="latest-movie-container">Loading latest...</span>
    </a>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">socials</span></span>
    </div>
    <div class="tr">
        <span class="tr-k">[x]</span>
        <span class="tr-v"><a href="https://x.com/PASSK3YS" target="_blank">@PASSK3YS</a></span>
    </div>
    <div class="tr">
        <span class="tr-k">[discord]</span>
        <span class="tr-v"><a href="https://discord.com/users/passkeys" target="_blank">passkeys</a></span>
    </div>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">tip-jar</span></span>
    </div>
    <div class="tr" style="max-width: 100%;">
        <span class="tr-k">[xmr]</span>
        <span class="xmr">46yuchLT4YATJjWkSFAD9LeNbD9jCtJHU9Vn3FhRsDJ95GHaDvp8ppzfd3u2L7hZ1DSB8n1kQPMrmeu5zQA9oT8XFv2ka4R</span>
    </div>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">gamertags</span></span>
    </div>
    <div class="tr">
        <span class="tr-k">[xbox]</span>
        <span class="tr-v"><a href="https://www.xbox.com/en-GB/play/user/m00t" target="_blank">m00t</a></span>
    </div>
    <div class="tr">
        <span class="tr-k">[steam]</span>
        <span class="tr-v"><a href="https://steamcommunity.com/id/m00t316/" target="_blank">m00t316</a></span>
    </div>
    <div class="prompt-line" style="margin-top: 22px;">
        <span class="prompt">$</span><span class="term-cursor"></span>
    </div>
</div>

<style>
    .prompt-line { display: flex; gap: 10px; align-items: baseline; margin-bottom: 6px; }
    .prompt { color: var(--accent); white-space: nowrap; }
    .cmd { color: var(--text); }

    .output { color: var(--text); margin: 2px 0 18px 0; }
    .output a, .tr .tr-v a, .about-text a { color: var(--accent); text-decoration: none; border-bottom: 1px dashed var(--accent); transition: border-color 0.2s ease, text-shadow 0.2s ease; }
    .output a:hover, .tr .tr-v a:hover, .about-text a:hover { border-bottom-style: solid; text-shadow: 0 0 14px var(--accent-glow); }

    .dim { color: var(--text-muted); }

    a.tr .tr-v,
    a.tr .tr-v .dim {
        color: var(--accent);
    }

    .term-cursor {
        display: inline-block;
        width: 0.55em; height: 1.05em;
        background: var(--accent);
        vertical-align: text-bottom;
        animation: term-blink 1s step-end infinite;
    }
    @keyframes term-blink { 50% { opacity: 0; } }

    .about-output {
        display: flex;
        gap: 22px;
        align-items: flex-start;
    }

    .bio-frame {
        flex-shrink: 0;
        padding: 3px;
        border: 1px solid var(--accent);
        border-radius: 4px;
        background: var(--accent-glow);
        line-height: 0;
    }
    .bio-frame img {
        display: block;
        width: 150px;
        height: auto;
        border-radius: 2px;
        filter: saturate(0.9) contrast(1.05);
        transition: filter 0.3s ease;
    }
    .bio-frame:hover img { filter: saturate(1.1) contrast(1.05); }

    .about-text { min-width: 0; }
    .about-text p { margin: 0 0 4px 0; }

    .section-cmd { margin-top: 26px; color: var(--text); }
    .command-name { color: var(--accent); }

    .tr {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 5px 0;
        width: fit-content;
        max-width: 100%;
        transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .tr:hover { transform: translateX(8px); }
    .tr .tr-k { color: var(--accent); opacity: 0.75; transition: color 0.25s ease, opacity 0.25s ease; }
    .tr:hover .tr-k { opacity: 1; }
    .tr .tr-v { color: var(--text); }

    a.tr { text-decoration: none; }

    .xmr {
        font-family: 'JetBrains Mono', monospace !important;
        font-size: 0.78rem;
        color: var(--text-muted);
        word-break: break-all;
        display: block;
        margin-top: 2px;
    }

    /* ---------- Now playing card: blurred album-art backdrop ---------- */
    .np {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: 12px;
        margin-top: 12px;
        max-width: 480px;
    }
    .np-bg {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: center;
        filter: blur(28px) saturate(1.3) brightness(0.32);
        transform: scale(1.35);
        transition: opacity 0.6s ease;
        opacity: 0;
    }
    .np-bg::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(11,11,18,0.25), rgba(11,11,18,0.55));
    }
    .np.playing .np-bg { opacity: 1; }
    .np-inner {
        position: relative;
        z-index: 1;
        display: flex; align-items: center; gap: 16px;
        padding: 18px 20px;
        background: rgba(18, 18, 27, 0.38);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
    }
    .np .art {
        width: 56px; height: 56px; border-radius: 8px;
        background-size: cover;
        background-position: center;
        border: 1px solid var(--border);
        background-color: var(--nav-bg);
        flex-shrink: 0;
    }
    .np-status {
        font-family: 'JetBrains Mono', monospace !important;
        font-size: 0.68rem;
        letter-spacing: 1px;
        color: var(--text-muted);
        margin-bottom: 4px;
    }
    .np-title {
        font-weight: 700;
        font-size: 0.95rem;
        color: var(--text);
    }
    .np-artist {
        color: var(--text-muted);
        font-size: 0.85rem;
    }

    @media (max-width: 640px) {
        .about-output { flex-direction: column; align-items: center; text-align: center; }
        .bio-frame img { width: 120px; }
        .np { max-width: none; }
    }
</style>

<script>
document.addEventListener("DOMContentLoaded", () => {
    fetch('/feed.json')
        .then(res => res.json())
        .then(data => {
            if (data.items && data.items.length > 0) {
                const firstPost = data.items[0];
                let dateStr = "";
                if (firstPost.date_published) {
                    const date = new Date(firstPost.date_published);
                    dateStr = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase();
                }
                const c = document.getElementById('latest-blog-container');
                c.classList.remove('dim');
                c.innerHTML = `${firstPost.title} <span class="dim">// ${dateStr}</span>`;
                document.getElementById('latest-blog-link').href = firstPost.url;
            }
        })
        .catch(() => {});

    fetch('/cinema-watchlist/2026/')
        .then(res => res.text())
        .then(pageHtml => {
            const firstMovie = new DOMParser().parseFromString(pageHtml, 'text/html').querySelector('.movie-card');
            if (firstMovie) {
                const c = document.getElementById('latest-movie-container');
                c.classList.remove('dim');
                c.innerHTML = `${firstMovie.querySelector('.movie-title').textContent} <span class="dim">// ${firstMovie.querySelector('.movie-date').textContent}</span>`;
            }
        })
        .catch(() => {});

    // Inline now-playing card: mirrors the floating player's data with a
    // blurred album-art backdrop while a track is actively playing.
    const workerUrl = 'https://xbox-tracker.snowy-scene-5750.workers.dev';

    async function resolveArt(title, artist, fallbackUrl) {
        const isDefault = url => !url || url.includes('2a96cbd8b46e442fc41c2b86b821562f');
        if (!isDefault(fallbackUrl)) return fallbackUrl;
        try {
            const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(title + ' ' + artist)}&entity=song&limit=1`);
            const data = await res.json();
            if (data.results && data.results.length > 0 && data.results[0].artworkUrl100) {
                return data.results[0].artworkUrl100.replace('100x100bb', '300x300bb');
            }
        } catch (e) {}
        return null;
    }

    async function fetchNowPlaying() {
        try {
            const res = await fetch(workerUrl);
            const data = await res.json();
            if (!data.music) return;

            const card = document.getElementById('np-card');
            const title = data.music.title || data.music.track || data.music.name || '';
            const artist = data.music.artist || '';

            document.getElementById('np-title').textContent = title || 'Nothing queued';
            document.getElementById('np-artist').textContent = artist;

            let statusText;
            if (data.music.isPlaying) {
                statusText = "I'M CURRENTLY LISTENING TO...";
                card.classList.add('playing');
            } else if (data.music.uts) {
                const mins = Math.floor((Date.now() - (data.music.uts * 1000)) / 60000);
                if (mins < 1) statusText = "LAST PLAYED • JUST NOW";
                else if (mins < 60) statusText = `LAST PLAYED • ${mins} MINS AGO`;
                else if (mins < 1440) statusText = `LAST PLAYED • ${Math.floor(mins / 60)} HRS AGO`;
                else statusText = `LAST PLAYED • ${Math.floor(mins / 1440)} DAYS AGO`;
                card.classList.remove('playing');
            } else {
                statusText = "LAST PLAYED";
                card.classList.remove('playing');
            }
            document.getElementById('np-status').textContent = statusText;

            // Only paint artwork (and the blurred backdrop) when a track is playing
            if (data.music.isPlaying && title) {
                const artUrl = await resolveArt(title, artist, data.music.image);
                if (artUrl) {
                    document.getElementById('np-art').style.backgroundImage = `url('${artUrl}')`;
                    document.getElementById('np-bg').style.backgroundImage = `url('${artUrl}')`;
                }
            }
        } catch (e) {}
    }

    fetchNowPlaying();
    setInterval(fetchNowPlaying, 5000);
});
</script>
