---
layout: default
title: Tools
permalink: /tools/
---

<div class="section-cmd tline" style="margin-top: 0;">
    <div class="prompt-line">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">tools</span> --list</span>
    </div>
    <p class="dim" style="margin: 2px 0 0 0;">A collection of privacy-focused, client-side tools and resources.</p>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/tools/standard-notes-themes/">
        <span class="tr-k">[themes]</span>
        <span class="doc-main">
            <span class="doc-title">Standard Notes Themes</span>
            <span class="doc-desc dim">A collection of custom themes including Standard Blue, Dark Mint, and Lights Out.</span>
            <span class="read-more">View Themes &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/tools/username-generator/">
        <span class="tr-k">[gen]</span>
        <span class="doc-main">
            <span class="doc-title">Username Generator</span>
            <span class="doc-desc dim">Generate secure, random usernames with optional keywords and numbers.</span>
            <span class="read-more">Open Tool &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/tools/snowflake/">
        <span class="tr-k">[tor]</span>
        <span class="doc-main">
            <span class="doc-title">Tor Snowflake Proxy</span>
            <span class="doc-desc dim">Opt in to become a Snowflake volunteer and help people in censored countries reach the open internet.</span>
            <span class="read-more">Volunteer &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <a class="doc-tr" href="/tools/recommendations/">
        <span class="tr-k">[recs]</span>
        <span class="doc-main">
            <span class="doc-title">Recommendations</span>
            <span class="doc-desc dim">My curated list of tools, software, and services I use and recommend.</span>
            <span class="read-more">View List &rarr;</span>
        </span>
    </a>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-top: 22px;">
        <span class="prompt">$</span><span class="term-cursor"></span>
    </div>
</div>

<style>
    /* Tools page — glass styling (shares homepage row styles from glass.css,
       adds only the page-specific bits here) */
    .prompt-line { display: none; }
    .term-cursor { display: none; }

    .section-cmd { margin-top: 20px; position: relative; }
    .section-cmd:first-of-type { margin-top: 0; }

    /* hairline rules between the tool rows */
    .section-cmd + .section-cmd::before {
        content: '';
        display: block;
        height: 1px;
        background: var(--border);
        margin-bottom: 16px;
    }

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

    .tline { opacity: 0; animation: tools-type-in 0.4s ease forwards; }
    @keyframes tools-type-in { to { opacity: 1; } }

    @media (prefers-reduced-motion: reduce) {
        .tline { opacity: 1 !important; animation: none !important; }
    }

    @media (max-width: 560px) {
        .doc-tr { grid-template-columns: 1fr; }
        .doc-tr .tr-k { padding: 12px 0 0 0; }
        .doc-main { padding: 6px 0 14px 0; }
    }
</style>
