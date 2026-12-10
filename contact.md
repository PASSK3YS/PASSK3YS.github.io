---
layout: default
title: Contact
permalink: /contact/
---

<div class="section-cmd tline" style="margin-top: 0;">
    <div class="prompt-line">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">contact</span> --methods</span>
    </div>
    <p class="dim" style="margin: 2px 0 0 0;">You can reach me using the following...</p>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">email</span> --encrypt</span>
    </div>
    <div class="tr">
        <span class="tr-v"><a href="mailto:hi@colfer.net">hi@colfer.net</a></span>
    </div>
    <p class="dim tr-note">If you use Proton Mail, all email communications will be end-to-end encrypted.</p>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">secure-chat</span></span>
    </div>
    <div class="tr">
        <span class="tr-v"><a href="https://signal.org" target="_blank">Signal</a></span>
    </div>
    <p class="dim tr-note">Trusted contacts only.</p>
</div>

<div class="section-cmd tline">
    <div class="prompt-line" style="margin-bottom: 2px;">
        <span class="prompt">$</span><span class="cmd"><span class="command-name">discord</span> --servers</span>
    </div>
    <div class="tr">
        <span class="tr-k">[proton]</span>
        <span class="tr-v"><a href="https://discord.com/invite/proton" target="_blank">Join Server</a></span>
    </div>
    <div class="tr">
        <span class="tr-k">[standard-notes]</span>
        <span class="tr-v"><a href="https://discord.com/invite/fxjJFxkRkY" target="_blank">Join Server</a></span>
    </div>
    <div class="prompt-line" style="margin-top: 22px;">
        <span class="prompt">$</span><span class="term-cursor"></span>
    </div>
</div>

<style>
    /* Contact page — glass styling (shares homepage row styles from glass.css,
       adds only the page-specific bits here) */
    .prompt-line { display: none; }

    .section-cmd { margin-top: 40px; position: relative; }
    .section-cmd:first-of-type { margin-top: 0; }

    /* hairline rule above each section, mirroring the homepage */
    .section-cmd + .section-cmd::before {
        content: '';
        display: block;
        height: 1px;
        background: var(--border);
        margin-bottom: 18px;
    }

    .dim { color: var(--text-muted); font-family: 'Atkinson Hyperlegible Next', sans-serif; }

    .command-name { color: var(--accent); font-family: 'JetBrains Mono', monospace; }
    .cmd { font-family: 'JetBrains Mono', monospace; }
    .prompt { font-family: 'JetBrains Mono', monospace; }

    .tr .tr-v a {
        color: var(--accent);
        text-decoration: none;
        border-bottom: none;
    }
    .tr .tr-v a:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
        text-shadow: none;
    }

    .term-cursor { display: none; }

    /* Rows reuse the shared .tr grid look via glass.css; tighten notes */
    .tr-note {
        font-size: 0.82rem;
        margin: 10px 0 0 0;
        line-height: 1.5;
        width: fit-content;
        max-width: 100%;
        color: var(--text-faint, var(--text-muted));
    }

    .tline { opacity: 0; animation: contact-type-in 0.4s ease forwards; }
    @keyframes contact-type-in { to { opacity: 1; } }

    @media (prefers-reduced-motion: reduce) {
        .tline { opacity: 1 !important; animation: none !important; }
    }
</style>
