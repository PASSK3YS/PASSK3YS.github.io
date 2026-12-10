---
layout: default
title: Now
permalink: /now/
last_updated: 2026-11-27
---

<style>
.now-shell { font-family: 'Atkinson Hyperlegible Next', sans-serif; }

.now-cmd { display: none; }

.now-intro {
    color: var(--text-muted);
    font-size: 1.02rem;
    line-height: 1.7;
    margin: 0 0 30px 0;
}

.now-section { margin-top: 40px; position: relative; }
.now-section + .now-section { margin-top: 32px; }

/* section label with hairline rule, matching the homepage rhythm */
.now-section .sec-head {
    font-size: 0.74rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: var(--text-faint, var(--text-muted));
    margin: 0 0 16px 0;
    display: flex; align-items: center; gap: 12px;
}
.now-section .sec-head::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
}

.now-list {
    list-style: none;
    padding: 0;
    margin: 0;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
}

.now-list li {
    padding: 13px 18px;
    line-height: 1.5;
    font-size: 0.95rem;
    color: var(--text-muted);
    border-bottom: 1px solid var(--border);
    background: var(--nav-bg, transparent);
    transition: background 0.15s ease;
}
.now-list li:last-child { border-bottom: none; }
.now-list li:hover { background: rgba(128, 128, 160, 0.05); }
.now-list li strong { color: var(--text); font-weight: 700; }

.now-meta {
    text-align: right;
    margin-top: 30px;
    font-size: 0.75rem;
    color: var(--text-muted);
    opacity: 0.6;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.term-cursor { display: none; }

.tline { opacity: 0; animation: now-rise 0.4s ease forwards; }
@keyframes now-rise { to { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
    .tline { opacity: 1 !important; animation: none !important; }
}
</style>

<div class="page-content now-shell">
    <div class="now-cmd">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">cat</span> /now/whats-new.txt</span>
    </div>
    <p class="now-intro">A snapshot of what is currently occupying my time and attention.</p>

    <div class="now-section tline">
        <h3 class="sec-head">working on</h3>
        <ul class="now-list">
            <li><strong>Editing my website</strong></li>
        </ul>
    </div>

    <div class="now-section tline">
        <h3 class="sec-head">playing</h3>
        <ul class="now-list">
            <li><strong>Grand Theft Auto VI</strong></li>
        </ul>
    </div>

    <div class="now-section tline">
        <h3 class="sec-head">watching</h3>
        <ul class="now-list">
            <li><strong>A Knight of the Seven Kingdoms </strong> on HBO Max</li>
        </ul>
    </div>

    <div class="now-section tline">
        <h3 class="sec-head">listening to</h3>
        <ul class="now-list">
            <li><strong>Any Batmobile song</strong></li>
        </ul>
    </div>

    <div class="now-meta">
        <p style="margin: 0;">Last updated: {{ page.last_updated | date: "%d %m %Y" }}</p>
    </div>
</div>
