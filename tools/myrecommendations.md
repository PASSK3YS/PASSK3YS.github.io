---
layout: default
title: Recommendations
permalink: /tools/recommendations/
---

<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&display=swap" rel="stylesheet">

<style>
.rec-shell { font-family: 'JetBrains Mono', monospace; }
.rec-shell p, .rec-shell li, .rec-shell span, .rec-shell div, .rec-shell label, .rec-shell summary { font-family: 'SUSE', sans-serif !important; }
.rec-shell h1, .rec-shell h3 { font-family: 'JetBrains Mono', monospace !important; }
.rec-shell pre, .rec-shell code { font-family: 'JetBrains Mono', monospace !important; }

.rec-back {
    font-size: 0.78rem;
    color: var(--text-muted);
    text-decoration: none;
    letter-spacing: 0.5px;
    transition: color 0.2s ease, text-shadow 0.2s ease;
    display: inline-block;
}
.rec-back:hover { color: var(--accent); text-shadow: 0 0 12px var(--accent-glow); }

.rec-cmd {
    display: flex;
    gap: 10px;
    align-items: baseline;
    margin: 18px 0 6px 0;
    flex-wrap: wrap;
}
.rec-cmd .prompt { color: var(--accent); white-space: nowrap; }
.rec-cmd .cmd { color: var(--text); font-size: 1.1rem; font-weight: 700; }
.rec-cmd .command-name { color: var(--accent); }

.rec-intro { font-family: 'SUSE', sans-serif !important; color: var(--text-muted); font-size: 0.95rem; margin: 0; }

.info-callout {
    background-color: rgba(99, 102, 241, 0.08);
    border: 1px dashed var(--accent);
    padding: 12px 16px;
    margin: 20px 0;
    border-radius: 4px;
    font-size: 0.9rem;
    color: var(--text);
    font-family: 'SUSE', sans-serif !important;
}

.info-callout a {
    color: var(--accent);
    font-weight: 700;
    text-decoration: underline;
}

.info-callout a:hover {
    text-decoration: none;
    text-shadow: 0 0 12px var(--accent-glow);
}

.dropdown-container {
    margin: 25px 0;
}

#section-nav {
    width: 100%;
    max-width: 320px;
    padding: 10px 14px;
    font-size: 0.85rem;
    font-family: 'JetBrains Mono', monospace !important;
    font-weight: 700;
    color: var(--accent);
    background-color: transparent;
    border: 1px dashed var(--border);
    border-radius: 4px;
    cursor: pointer;
    outline: none;
    transition: all 0.2s ease;
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
    background-repeat: no-repeat;
    background-position: right 14px top 50%;
    background-size: 11px auto;
}

#section-nav:hover, #section-nav:focus {
    border-color: var(--accent);
    border-style: solid;
    box-shadow: 0 0 10px var(--accent-glow);
}

[data-theme="dark"] #section-nav {
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23e2e8f0%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
}

.grid-container {
    display: flex;
    flex-direction: column;
    gap: 26px;
    margin-top: 30px;
}

.grid-item {
    scroll-margin-top: 100px;
    background: var(--nav-bg);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 22px;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.grid-item:hover {
    border-color: var(--accent);
    transform: translateY(-3px);
    box-shadow: 0 0 20px -6px var(--accent-glow);
}

.grid-item h3 {
    margin-top: 0;
    margin-bottom: 20px;
    font-size: 1.05rem;
    color: var(--accent);
    text-transform: lowercase;
    letter-spacing: 0.5px;
    border-bottom: 1px dashed var(--border);
    padding-bottom: 10px;
    display: flex;
    gap: 8px;
    align-items: baseline;
    text-shadow: 0 0 14px var(--accent-glow);
}

.product-entry {
    display: flex;
    flex-direction: column;
    padding: 18px 0;
    border-bottom: 1px dashed var(--border);
}

.product-entry:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.product-header {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 12px;
}

.product-logo {
    width: 36px;
    height: 36px;
    object-fit: contain;
    border-radius: 4px;
    background-color: var(--bg-solid);
    padding: 4px;
    border: 1px solid var(--border);
    transition: border-color 0.25s ease;
}

.product-entry:hover .product-logo { border-color: var(--accent); }

.product-name {
    font-size: 1.1rem;
    font-weight: 700;
    text-decoration: none;
    color: var(--text);
    font-family: 'SUSE', sans-serif !important;
    transition: color 0.25s ease;
}

.product-name:hover {
    color: var(--accent);
    text-shadow: 0 0 12px var(--accent-glow);
}

.product-details-dropdown {
    width: 100%;
}

.dropdown-title {
    color: var(--accent);
    font-family: 'JetBrains Mono', monospace !important;
    font-size: 0.78rem;
    cursor: pointer;
    margin-bottom: 12px;
    display: list-item;
    transition: color 0.2s ease;
}

.dropdown-title:hover {
    color: var(--accent-hover);
}

.product-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    font-size: 0.92rem;
    background: rgba(139, 124, 255, 0.04);
    border: 1px dashed var(--border);
    border-radius: 4px;
    padding: 14px;
}

@media (max-width: 600px) {
    .product-details {
        grid-template-columns: 1fr;
        gap: 15px;
    }
}

.pros-title {
    color: #10b981;
    display: block;
    font-weight: bold;
    margin-bottom: 8px;
    font-family: 'JetBrains Mono', monospace !important;
    font-size: 0.85rem;
}

.cons-title {
    color: #ef4444;
    display: block;
    font-weight: bold;
    margin-bottom: 8px;
    font-family: 'JetBrains Mono', monospace !important;
    font-size: 0.85rem;
}

.product-details ul {
    list-style: none;
    padding-left: 0;
    margin: 0;
}

.product-details li {
    margin-bottom: 6px;
    color: var(--text);
    position: relative;
    padding-left: 20px;
}

.product-details li::before {
    content: ">>";
    font-family: 'JetBrains Mono', monospace !important;
    color: var(--accent);
    opacity: 0.6;
    position: absolute;
    left: 0;
    font-size: 0.85em;
}
</style>

<div class="page-content rec-shell">
<a href="/tools/" class="rec-back">&larr; cd /tools/</a>

  <div class="rec-cmd">
    <span class="prompt">$</span><span class="cmd"><span class="command-name">cat</span> /recs/recommended-tools.txt</span>
  </div>
  <p class="rec-intro">This page contains zero affiliate links.<br>
  My recommendations based on personal use and trust:</p>

  <div class="info-callout">
      This page is under development. Information may be missing or incorrect.
      Incorrect information? <a href="https://github.com/PASSK3YS/PASSK3YS.github.io/issues" target="_blank">Open a GitHub issue</a>
  </div>

  <div class="dropdown-container">
      <select id="section-nav" aria-label="Jump to section" onchange="if (this.value) window.location.hash = this.value;">
          <option value="">Jump to a section...</option>
          <option value="#browser">💻 Browser</option>
          <option value="#calendar">📆 Calendar</option>
          <option value="#chat">🗨️ Chat</option>
          <option value="#cloud-storage">☁️ Cloud Storage</option>
          <option value="#email">✉️ Email</option>
          <option value="#documents">📄 Documents & Spreadsheets</option>
          <option value="#email-aliasing">📧 Email Aliasing</option>
          <option value="#notes">📓 Notes</option>
          <option value="#password-manager">🪪 Password Manager</option>
          <option value="#photo-management">📷 Photo Management</option>
          <option value="#search-engine">🔍 Search Engine</option>
          <option value="#vpn">🛡️ VPN</option>
          <option value="#dns">🌐 DNS</option>
          <option value="#os">🐧 OS</option>
      </select>
  </div>

  <div class="grid-container">
      <div class="grid-item" id="browser">
          <h3>💻 Browser</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/vivaldi-browser-icon.svg" alt="Vivaldi Logo" class="product-logo">
                  <a href="https://vivaldi.com" target="_blank" class="product-name">Vivaldi</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Group related tabs into named stacks.</li>
                              <li>Sync bookmarks and other browser data with end-to-end encryption.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Some parts of the browser have a proprietary licence.</li>
                              <li>The browser sends Vivaldi a daily usage report with an installation ID.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/helium-app-icon.svg" alt="Helium Logo" class="product-logo">
                  <a href="https://helium.computer" target="_blank" class="product-name">Helium</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Built-in ad blocking.</li>
                              <li>Optional Widevine support allows playback on services such as Netflix.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>The browser is in desktop beta, with no mobile app or built-in device sync.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/brave-icon.svg" alt="Brave Logo" class="product-logo">
                  <a href="https://brave.com/origin" target="_blank" class="product-name">Brave Origin</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Keeps Brave Shields and lets you switch off extras such as Rewards and Wallet.</li>
                              <li>Linux users can download it for free.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Windows and macOS require a one-off purchase.</li>
                              <li>Android and iOS require a paid upgrade within Brave.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/floorp-browser-icon.svg" alt="Floorp Logo" class="product-logo">
                  <a href="https://floorp.app" target="_blank" class="product-name">Floorp</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Open-source desktop browser based on Firefox.</li>
                              <li>View two tabs side by side or use Firefox containers to separate logins by workspace.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Only one workspace is visible per window.</li>
                              <li>The iOS version is still a TestFlight beta.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/mullvad-browser-icon.svg" alt="Mullvad Browser Logo" class="product-logo">
                  <a href="https://mullvad.net/en/browser" target="_blank" class="product-name">Mullvad Browser</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Letterboxing makes your screen harder to identify by fitting webpages into standard sizes.</li>
                              <li>The New Identity button clears cookies and browsing history.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Firefox Sync is disabled.</li>
                              <li>Letterboxing can leave unused space around pages.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="calendar">
          <h3>📆 Calendar</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-calendar-icon.svg" alt="Proton Calendar Logo" class="product-logo">
                  <a href="https://proton.me/calendar" target="_blank" class="product-name">Proton Calendar</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Event titles, descriptions and locations are end-to-end encrypted.</li>
                              <li>Import existing calendars and give other Proton users editing access.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>People using a public calendar link can only view events.</li>
                              <li>Proton can see scheduling details such as start and end times.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="chat">
          <h3>🗨️ Chat</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/signal-app-icon.svg" alt="Signal Logo" class="product-logo">
                  <a href="https://signal.org" target="_blank" class="product-name">Signal</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Messages and calls use end-to-end encryption by default.</li>
                              <li>A username lets you connect without giving new contacts your number.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Registration still requires a phone number.</li>
                              <li>Username lookup requires an exact match, including the numbers at the end.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/simplex-chat-icon.svg" alt="SimpleX Chat Logo" class="product-logo">
                  <a href="https://simplex.chat/" target="_blank" class="product-name">SimpleX Chat</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>No phone number or network-wide user ID is required.</li>
                              <li>Separate message queues keep connections from sharing a single public identifier.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Starting a conversation requires exchanging an invitation or contact address. There’s no global user directory.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="cloud-storage">
          <h3>☁️ Cloud Storage</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-drive-icon.svg" alt="Proton Drive Logo" class="product-logo">
                  <a href="https://proton.me/drive" target="_blank" class="product-name">Proton Drive</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>File contents and names are end-to-end encrypted.</li>
                              <li>Password-protected links let you share files outside Proton.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Free storage starts at 2 GB. Complete the welcome checklist within 30 days to raise it to 5 GB.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/filen-app-icon.svg" alt="Filen Logo" class="product-logo">
                  <a href="https://filen.io" target="_blank" class="product-name">Filen</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Eligible accounts include 10 GB of free storage.</li>
                              <li>Files are encrypted on your device before upload.</li>
                              <li>Desktop clients are available for Linux, Windows and macOS.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Registering through a VPN or proxy can affect eligibility for the free storage allowance.</li>
                              <li>Filen deletes free account data after three months of inactivity.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/cryptomator-icon.svg" alt="Cryptomator Logo" class="product-logo">
                  <a href="https://cryptomator.org" target="_blank" class="product-name">Cryptomator</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Encrypt individual files and filenames before your sync app uploads them.</li>
                              <li>Keep using a cloud provider that supports a locally synced folder.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>You supply the storage and sync service.</li>
                              <li>File sizes and timestamps can still be visible to the storage provider.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="email">
          <h3>✉️ Email</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-mail-icon.svg" alt="Proton Mail Logo" class="product-logo">
                  <a href="https://proton.me/mail" target="_blank" class="product-name">Proton Mail</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Messages between Proton Mail accounts are end-to-end encrypted automatically.</li>
                              <li>Password-protected emails extend this to recipients outside Proton.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Sending end-to-end encrypted mail to another provider requires a shared password or PGP.</li>
                              <li>Subject lines lack end-to-end encryption, even between Proton users.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/tuta-mail-icon.svg" alt="Tuta Logo" class="product-logo">
                  <a href="https://tuta.com" target="_blank" class="product-name">Tuta Mail</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Tuta includes subject lines and attachments in end-to-end encrypted messages.</li>
                              <li>A shared password lets you send encrypted messages to people outside Tuta.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>No standard IMAP access for third-party mail clients.</li>
                              <li>Automatic inbox rules require a paid account.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/fastmail-icon.svg" alt="Fastmail Logo" class="product-logo">
                  <a href="https://fastmail.com" target="_blank" class="product-name">Fastmail</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Masked Email lets you use a different address for each service.</li>
                              <li>Schedule outgoing messages or snooze incoming mail.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Basic accounts exclude third-party mail apps and custom domains.</li>
                              <li>The webmail service does not provide built-in end-to-end message encryption.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="documents">
          <h3>📄 Documents & Spreadsheets</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-docs-icon.svg" alt="Proton Docs Logo" class="product-logo">
                  <a href="https://proton.me/docs" target="_blank" class="product-name">Proton Docs</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Edit together in real time and see changes as they happen.</li>
                              <li>Import Word documents and export a copy for use outside Proton.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Editing an imported Word file creates a separate Docs copy. Changes don’t update the original.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-sheets-icon.svg" alt="Proton Sheets Logo" class="product-logo">
                  <a href="https://proton.me/sheets" target="_blank" class="product-name">Proton Sheets</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Import XLSX, CSV and TSV files.</li>
                              <li>Several people can edit a sheet at once.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>On Windows and macOS, Drive syncs a placeholder. Export the sheet to use it in another app.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/cryptpad-icon.svg" alt="CryptPad Logo" class="product-logo">
                  <a href="https://cryptpad.fr" target="_blank" class="product-name">CryptPad</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Guests can collaborate without registering.</li>
                              <li>Share view-only or editing links for a document.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Guest documents can expire after three months without activity.</li>
                              <li>Guests can’t upload files such as images or PDFs to their drive.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="email-aliasing">
          <h3>📧 Email Aliasing</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/simplelogin-icon.svg" alt="SimpleLogin Logo" class="product-logo">
                  <a href="https://simplelogin.io" target="_blank" class="product-name">SimpleLogin</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The free plan includes replies from aliases and unlimited forwarding bandwidth.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Free accounts are limited to 10 aliases and one destination mailbox.</li>
                              <li>Custom domains require Premium.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/addydotio-icon.svg" alt="Addy.io Logo" class="product-logo">
                  <a href="https://addy.io" target="_blank" class="product-name">Addy.io</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Unlimited standard aliases on the free plan.</li>
                              <li>Free accounts can also use up to 10 active shared-domain aliases.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Free forwarding is limited to one recipient. After 10 MB in a month, new mail is rejected until the next month or an upgrade.</li>
                              <li>Replying from aliases and using your own domain require a paid plan.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="notes">
          <h3>📓 Notes</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/standard-notes-icon.svg" alt="Standard Notes Logo" class="product-logo">
                  <a href="https://standardnotes.com" target="_blank" class="product-name">Standard Notes</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>End-to-end encrypted notes with offline access and device sync.</li>
                              <li>Tags and plain text editing are available for free.</li>
                              <li>Free accounts can export notes and receive daily encrypted email backups.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Rich text, Markdown and checklists in Super notes require a paid plan.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/joplin-icon.svg" alt="Joplin Logo" class="product-logo">
                  <a href="https://joplinapp.org" target="_blank" class="product-name">Joplin</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Notes are stored locally and work offline.</li>
                              <li>Choose a sync target such as Dropbox, OneDrive or your own WebDAV server.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>End-to-end encryption for sync needs manual setup. Enable it on one device first, then sync the others.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="password-manager">
          <h3>🪪 Password Manager</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-pass-icon.svg" alt="Proton Pass Logo" class="product-logo">
                  <a href="https://proton.me/pass" target="_blank" class="product-name">Proton Pass</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Free accounts include unlimited logins, passkeys and sync across devices.</li>
                              <li>Weak and reused password alerts are included for free.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>The free plan includes 10 email aliases and stores authenticator codes for up to three items.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/bitwarden-icon.svg" alt="Bitwarden Logo" class="product-logo">
                  <a href="https://bitwarden.com" target="_blank" class="product-name">Bitwarden</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Unlimited saved logins and device sync on the free plan.</li>
                              <li>You can run your own Bitwarden server.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>File attachments, emergency access and generating two-factor codes within the vault require a paid plan.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/1password-icon2.svg" alt="1Password Logo" class="product-logo">
                  <a href="https://1password.com" target="_blank" class="product-name">1Password</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Watchtower flags reused passwords and sites affected by breaches.</li>
                              <li>Password-based accounts use both a Secret Key and your account password.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Continued use after the trial requires a subscription.</li>
                              <li>For a password-based account, you’ll also need the Secret Key when setting up a new device.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/keepassxc-icon.svg" alt="KeePassXC Logo" class="product-logo">
                  <a href="https://keepassxc.org/" target="_blank" class="product-name">KeePassXC</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Keep passwords in an encrypted database on your computer.</li>
                              <li>The browser extension can fill logins from an unlocked database.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>You manage database backups and arrange your own sync between devices.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="photo-management">
          <h3>📷 Photo Management</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/ente-icon.svg" alt="Ente Logo" class="product-logo">
                  <a href="https://ente.com" target="_blank" class="product-name">Ente</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Automatic backups and shared albums use end-to-end encryption.</li>
                              <li>The free plan includes 10 GB.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>On iOS, force-quitting Ente stops background backups until you reopen the app.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-drive-icon.svg" alt="Proton Drive Logo" class="product-logo">
                  <a href="https://proton.me/drive" target="_blank" class="product-name">Proton Drive</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Back up photos from Android or iOS and organise them into albums.</li>
                              <li>Android lets you include other folders alongside the camera roll.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Android only backs up the Camera folder by default.</li>
                              <li>Force-quitting the iOS app interrupts uploads.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/immich-icon.svg" alt="Immich Logo" class="product-logo">
                  <a href="https://immich.app" target="_blank" class="product-name">Immich</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Back up selected phone albums to a server you control.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>You maintain the server and its storage.</li>
                              <li>A database backup alone won’t restore your photos. Back up the original files too.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="search-engine">
          <h3>🔍 Search Engine</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/kagi-search-icon.svg" alt="Kagi Logo" class="product-logo">
                  <a href="https://kagi.com" target="_blank" class="product-name">Kagi</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Search results are ad-free.</li>
                              <li>You can try 100 searches for free.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Continued use requires a subscription. The Starter plan covers 300 searches per month.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/duckduckgo-icon.svg" alt="DuckDuckGo Logo" class="product-logo">
                  <a href="https://duckduckgo.com" target="_blank" class="product-name">DuckDuckGo</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Search ads are based on the current query.</li>
                              <li>DuckDuckGo combines its own crawler with results from other sources.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Most traditional web links come from Bing, so switching from Bing may give you similar results.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/brave-icon.svg" alt="Brave Search Logo" class="product-logo">
                  <a href="https://search.brave.com" target="_blank" class="product-name">Brave Search</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Brave builds its own web index, offering a different source of results from Google or Bing.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>The free service can show ads. Removing them through Brave requires a Premium subscription.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="vpn">
          <h3>🛡️ VPN</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/proton-vpn-icon.svg" alt="Proton VPN Logo" class="product-logo">
                  <a href="https://protonvpn.com" target="_blank" class="product-name">Proton VPN</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The free plan has no monthly data cap.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>On the free plan, Proton chooses the next server at random and makes you wait between switches.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/windscribe-icon.svg" alt="Windscribe Logo" class="product-logo">
                  <a href="https://windscribe.com" target="_blank" class="product-name">Windscribe</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The free plan lets you pick from a limited set of countries.</li>
                              <li>You can use it without providing an email address.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>The 2 GB monthly allowance rises to 10 GB if you confirm your email and stay subscribed to promotional emails.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/mullvad-icon.svg" alt="Mullvad VPN Logo" class="product-logo">
                  <a href="https://mullvad.net" target="_blank" class="product-name">Mullvad VPN</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The standard rate is €5 a month even if you pay for a single month.</li>
                              <li>One account covers up to five devices.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Prepaying for a year doesn’t lower the standard monthly rate.</li>
                              <li>No port forwarding for applications that need an incoming connection.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="dns">
          <h3>🌐 DNS</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/nextdns-icon.svg" alt="NextDNS Logo" class="product-logo">
                  <a href="https://nextdns.io/" target="_blank" class="product-name">NextDNS</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Choose from built-in blocklists and allow or deny individual domains.</li>
                              <li>The free plan supports multiple devices.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>After 300,000 queries in a month, the free service still resolves domains but stops filtering until the quota resets.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/controd-icon.svg" alt="Control D Logo" class="product-logo">
                  <a href="https://controld.com" target="_blank" class="product-name">Control D</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Public resolvers offer preset filters without an account.</li>
                              <li>The free resolvers support encrypted DNS.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Free public resolvers lack analytics and individual device profiles. Custom filtering needs a paid plan.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/mullvad-icon.svg" alt="Mullvad DNS Logo" class="product-logo">
                  <a href="https://mullvad.net/en/help/dns-over-https-and-dns-over-tls" target="_blank" class="product-name">Mullvad DNS</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Public service discontinued · Pros &amp; Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Mullvad VPN still handles DNS inside the tunnel. VPN users don’t need to configure a separate resolver.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Mullvad announced the closure of its public DNS service for 2 November 2026. If you entered those servers manually, switch to another resolver.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>

      <div class="grid-item" id="os">
          <h3>🐧 OS</h3>
          
          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/cachyos-icon.svg" alt="CachyOS Logo" class="product-logo">
                  <a href="https://cachyos.org/" target="_blank" class="product-name">CachyOS</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The Arch-based rolling release delivers new packages without a major OS upgrade.</li>
                              <li>CachyOS builds optimised packages for several CPU generations.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>The standard online installer needs a reliable internet connection.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/fedora-icon.svg" alt="Fedora Logo" class="product-logo">
                  <a href="https://www.fedoraproject.org/" target="_blank" class="product-name">Fedora</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Fedora Workstation offers a GNOME desktop with regular updates from upstream projects.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Each release receives updates for about 13 months. Staying supported means upgrading regularly.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/zorin-os-icon.svg" alt="ZorinOS Logo" class="product-logo">
                  <a href="https://zorin.com/os/" target="_blank" class="product-name">ZorinOS</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>The free Core edition includes a choice of desktop layouts.</li>
                              <li>Optional Windows App Support runs some Windows programs through Wine.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Compatibility varies by application.</li>
                              <li>Some desktop layouts are exclusive to the paid Pro edition.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>

          <div class="product-entry">
              <div class="product-header">
                  <img src="/assets/icons/linux-mint-icon.svg" alt="Linux Mint Logo" class="product-logo">
                  <a href="https://linuxmint.com/" target="_blank" class="product-name">Linux Mint</a>
              </div>
              <details class="product-details-dropdown">
                  <summary class="dropdown-title">Pros & Cons</summary>
                  <div class="product-details">
                      <div class="pros-section">
                          <strong class="pros-title">Pros:</strong>
                          <ul>
                              <li>Choose between Cinnamon, MATE and Xfce desktops.</li>
                              <li>The 22.x series receives long-term support until April 2029.</li>
                          </ul>
                      </div>
                      <div class="cons-section">
                          <strong class="cons-title">Cons:</strong>
                          <ul>
                              <li>Major version upgrades can take hours and may require intermediate upgrades. Allow time for a system snapshot first.</li>
                          </ul>
                      </div>
                  </div>
              </details>
          </div>
      </div>
  </div>
</div>
