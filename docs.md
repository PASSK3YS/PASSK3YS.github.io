---
layout: default
title: Documentation
description: "My personal knowledge base: Tutorials, guides, and technical resources."
permalink: /docs/
---

<div class="section-cmd tline" style="margin-top: 0;">
    <div class="prompt-line">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">docs</span> --list</span>
    </div>
    <p class="dim" style="margin: 2px 0 0 0;">{{ page.description }}</p>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/docs/standard-notes/">
        <span class="tr-k">[sn]</span>
        <span class="doc-main">
            <span class="doc-title">Standard Notes</span>
            <span class="doc-desc dim">An end-to-end encrypted note taking application.</span>
            <span class="read-more">View resources &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/docs/proton-mail/">
        <span class="tr-k">[pm]</span>
        <span class="doc-main">
            <span class="doc-title">Proton Mail</span>
            <span class="doc-desc dim">A privacy focused email service.</span>
            <span class="read-more">View resources &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/docs/discord/">
        <span class="tr-k">[dc]</span>
        <span class="doc-main">
            <span class="doc-title">Discord</span>
            <span class="doc-desc dim">A platform for chats and communities.</span>
            <span class="read-more">View resources &rarr;</span>
        </span>
    </a>
</div>

<style>
    /* Docs index — glass styling (shares homepage row styles from glass.css,
       adds only the page-specific bits here) */
    .prompt-line { display: none; }
    .term-cursor { display: none; }

    .section-cmd:first-of-type { margin-top: 0; }

    .dim { color: var(--text-muted); font-family: 'Atkinson Hyperlegible Next', sans-serif; }

    .command-name { color: var(--accent); font-family: 'JetBrains Mono', monospace; }
    .cmd { font-family: 'JetBrains Mono', monospace; }
    .prompt { font-family: 'JetBrains Mono', monospace; }

    .doc-tr {
        display: grid;
        grid-template-columns: 160px 1fr;
        gap: 0 12px;
        padding: 0;
        text-decoration: none;
        transition: none;
        font-family: 'Atkinson Hyperlegible Next', sans-serif;
    }
    .doc-tr .tr-k {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.78rem;
        color: var(--text-faint, var(--text-muted));
        opacity: 1;
        padding: 14px 18px;
        align-self: start;
    }

    .doc-main {
        display: flex;
        flex-direction: column;
        min-width: 0;
        padding: 13px 18px 13px 0;
    }
    .doc-title {
        font-family: 'Atkinson Hyperlegible Next', sans-serif;
        font-size: 1rem;
        font-weight: 700;
        color: var(--text);
        transition: color 0.15s ease;
    }
    .doc-tr:hover .doc-title { color: var(--accent); }
    .doc-desc {
        font-size: 0.88rem;
        line-height: 1.55;
        margin-top: 4px;
    }
    .read-more {
        display: inline-block;
        margin-top: 10px;
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--text-muted);
        transition: color 0.2s ease;
    }
    .doc-tr:hover .read-more { color: var(--accent); }

    .tline { opacity: 0; animation: docs-type-in 0.4s ease forwards; }
    @keyframes docs-type-in { to { opacity: 1; } }

    @media (prefers-reduced-motion: reduce) {
        .tline { opacity: 1 !important; animation: none !important; }
    }

    @media (max-width: 560px) {
        .doc-tr { grid-template-columns: 1fr; }
        .doc-tr .tr-k { padding: 12px 0 0 0; }
        .doc-main { padding: 6px 0 14px 0; }
    }
</style>
