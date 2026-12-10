---
layout: default
title: Privacy Policy
permalink: /privacy/
---

<div class="section-cmd tline" style="margin-top: 0;">
    <div class="prompt-line">
        <span class="prompt">$</span><span class="cmd"><span class="command-name"> privacy-policy</span></span>
    </div>
    <p class="dim" style="margin: 2px 0 0 0;">Last updated: November 17, 2026</p>
</div>

<div class="policy tline">

  <h3 class="pol-head">1. The Short Version</h3>
  <p>I respect your privacy. This website does not use tracking cookies, does not run invasive analytics, and does not sell your personal data. It is designed to be as lightweight and privacy-respecting as possible.</p>

  <h3 class="pol-head">2. Data Collection</h3>
  <p>Because this is a static website, the personal information I collect is what you voluntarily choose to share with me:</p>
  <ul>
    <li><strong>Email Communications:</strong> If you email me via my contact page, I will receive your email address and any information you include in your message.</li>
    <li><strong>Upvote System:</strong> To prevent spam and ensure each visitor can only vote once per blog post, the custom Cloudflare Worker powering the upvote button processes your IP address. Your IP is instantly cryptographically hashed; it is never stored in plain text. Only this anonymized hash is securely stored in a Cloudflare KV database to prevent duplicate votes.</li>
    <li><strong>GitHub Contributions:</strong> If you submit an edit or contribute to a document on this website via GitHub, your public GitHub profile (including your username and avatar) will be automatically fetched and displayed on the relevant page as a contributor.</li>
    <li><strong>Server Logs:</strong> This website is hosted on GitHub Pages. Like all web hosts, GitHub automatically collects standard server logs, which may include your IP address, browser type, and the pages you visit. This is required for security and to serve the website to you.</li>
  </ul>

  <h3 class="pol-head">3. Third-Party Services &amp; Security</h3>
  <p>To protect my website from spam and bot abuse, I use <strong>Cloudflare Turnstile</strong>. Turnstile is a privacy-first alternative to traditional CAPTCHAs. It verifies that you are a real human without tracking you across the web or using your data for targeted advertising. Cloudflare may process some standard technical data (like device or browser characteristics) strictly for the purpose of bot detection.</p>
  <p>The <strong>Tor Snowflake</strong> page embeds a widget from the Tor Project (<em>snowflake.torproject.org</em>). If you <em>choose</em> to opt in, your browser connects to Tor's infrastructure and temporarily proxies traffic for Tor users in censored regions. This only happens after you explicitly toggle the widget on, and you can turn it off at any time by leaving the page or toggling off. Snowflake never reveals your IP address to the people you help, and you never see their traffic or identity. The Tor Project's own <a href="https://support.torproject.org/" class="pol-link">privacy policy</a> applies to that connection.</p>

  <h3 class="pol-head">4. How Your Data is Used</h3>
  <p>Email correspondence is used strictly to reply to your inquiries. If you contribute to a document on this website, your public avatar and username are displayed to credit your edits. The upvote system processes and stores anonymized hash data solely to maintain accurate vote counts and prevent spam abuse. Snowflake proxying is voluntary and is used only to relay encrypted traffic between Tor users and the Tor network.</p>

  <h3 class="pol-head">5. Cookies and Trackers</h3>
  <p>This site does not set any tracking cookies, advertising cookies, or third-party analytics scripts. You are completely free to browse without being followed. The Snowflake widget is an embedded third-party element, but it is opt-in only and performs no tracking or analytics.</p>

  <h3 class="pol-head">6. Your Rights</h3>
  <p>If you have sent me an email and would like your information permanently deleted from my records, simply <a href="/contact/" class="pol-link">contact me</a> and I will remove it immediately.</p>

</div>

<style>
    /* Privacy page — glass styling (shares homepage row styles from glass.css,
       adds only the page-specific bits here) */
    .prompt-line { display: none; }
    .term-cursor { display: none; }

    .section-cmd:first-of-type { margin-top: 0; }

    .dim { color: var(--text-muted); font-family: 'Atkinson Hyperlegible Next', sans-serif; }

    .command-name { color: var(--accent); font-family: 'JetBrains Mono', monospace; }
    .cmd { font-family: 'JetBrains Mono', monospace; }
    .prompt { font-family: 'JetBrains Mono', monospace; }

    .policy {
        max-width: 780px;
        color: var(--text-muted);
        line-height: 1.75;
        font-size: 0.98rem;
    }
    .policy p, .policy li { color: var(--text-muted); }
    .policy strong { color: var(--text); }

    /* section headings become the micro-label + hairline rule pattern */
    .pol-head {
        color: var(--text-faint, var(--text-muted));
        font-family: 'Atkinson Hyperlegible Next', sans-serif;
        font-size: 0.74rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        margin: 42px 0 14px 0;
        display: flex;
        align-items: center;
        gap: 12px;
        text-shadow: none;
    }
    .pol-head::after {
        content: '';
        flex: 1;
        height: 1px;
        background: var(--border);
    }
    .policy .pol-head:first-child { margin-top: 30px; }

    .policy ul {
        padding-left: 22px;
        margin: 10px 0;
    }
    .policy li { margin-bottom: 10px; }

    .pol-link {
        color: var(--accent);
        text-decoration: none;
        border-bottom: 1px solid rgba(139, 124, 255, 0.4);
        transition: border-color 0.2s ease;
    }
    .pol-link:hover {
        border-bottom-color: var(--accent);
        text-shadow: none;
    }

    .tline { opacity: 0; animation: priv-type-in 0.4s ease forwards; }
    @keyframes priv-type-in { to { opacity: 1; } }

    @media (prefers-reduced-motion: reduce) {
        .tline { opacity: 1 !important; animation: none !important; }
    }
</style>
