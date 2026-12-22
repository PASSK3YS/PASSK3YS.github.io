---
published: false
---

# Kieran Colfer’s personal website

## Start here

This is [PASSK3YS/PASSK3YS.github.io](https://github.com/PASSK3YS/PASSK3YS.github.io), the source of [kieran.colfer.net](https://kieran.colfer.net/). It is Kieran’s personal site, blog and cinema diary. Preserve the terminal window design and the personal voice. This handover covers main through `18fc5d5`. Check the latest history and the current request before editing.

The separate [docs repository](https://github.com/PASSK3YS/docs) runs [docs.colfer.net](https://docs.colfer.net/) with Node.js 24. Guides, recommendations, browser tools and their changelog belong there. See its [migration handover](https://github.com/PASSK3YS/docs/blob/main/HANDOVER.md) if still present. Keep the two checkouts, builds and deployments independent.

- This file is optional migration documentation. Neither website needs it to build. The front matter keeps this document out of normal Jekyll publication. Everything committed to this repository is public on GitHub.
- Start with `git status -sb`, `git remote get-url origin`, `git log -5 --oneline` and any current repository instructions. Preserve existing work. The snapshot commit is a reference, not a reset target.
- Read [README.md](README.md) and [LICENSE](LICENSE). The code is MIT licensed. Personal writing and photographs remain Kieran’s copyrighted content. Respect the separate licences for themes and third-party assets.

## Fresh Linux checkout

Use Git, Ruby 3.4 and Bundler. The [production workflow](.github/workflows/jekyll.yml) uses Ruby 3.4 on Ubuntu. At handover the lockfile records Bundler 4.0.18 and includes x86_64-linux and Windows. Install Ruby through your preferred version manager, plus a compiler, make and Ruby development headers if native gems need them.

```sh
mkdir -p ~/src
cd ~/src
git clone https://github.com/PASSK3YS/PASSK3YS.github.io.git
cd PASSK3YS.github.io
ruby --version
gem install bundler -v 4.0.18
bundle --version
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Open [localhost](http://127.0.0.1:4000/). Stop with Ctrl+C. Restart after configuration changes. For a clean production-style check run the following from the repository root.

```sh
JEKYLL_ENV=production bundle exec jekyll build --baseurl ""
git status -sb
git diff --check
```

Review any unexpected lockfile changes. On another CPU architecture check `bundle platform` before deciding whether to add a platform. Do not copy Windows gems or build outputs. The Gemfile includes the Windows directory monitor `wdm`. Check the actual Bundler error before changing dependencies. Use the CI workflow as the reference. Avoid committing local Bundler settings, caches, generated `_site/` or unrelated lockfile edits.

The former Windows working clones lived below `%USERPROFILE%\.codex\visualizations\<date>\<session>`. The folder called `original` was this site and `site` was docs. The old `%USERPROFILE%\Documents\ChatGPT\Website` workspace contained unrelated personal files. No dependency on those locations, clipboard screenshots or the Codex chat is required. On Linux use `cd`, `ls`, `cat`, `grep` or `rg` in place of PowerShell navigation and file commands. Paths use forward slashes and case matters. Set up Git identity and GitHub authentication locally. Never commit sign-in material, private configuration or personal test data.

## Architecture and file map

Jekyll 3.10 uses Liquid templates, Kramdown Markdown, YAML front matter and a custom Ruby plugin. Generated HTML, CSS and browser JavaScript are served by GitHub Pages. Edit source rather than generated output.

| Files | Role |
|---|---|
| `_config.yml`, `Gemfile`, `Gemfile.lock` | Production URL, repository, permalink structure, legacy docs collection and locked Ruby dependencies. |
| `_layouts/default.html` | Shared terminal shell, substantial inline styling, navigation, system/light/dark preference, footer and latest GitHub revision lookup. Inspect this before editing `assets/css/style.css`. |
| `index.md`, `contact.md`, `now.md`, `privacy.md`, `404.html`, `favicon.ico` | Personal pages, policy, missing-page handling and branding. The docs footer links directly to `/privacy/`. Preserve that route. |
| `blog.html`, `_posts/`, `_layouts/post.html`, `feed.xml`, `feed.json` | Blog index, individual posts and feeds. Use an existing post as a template, with a dated filename and appropriate front matter. Default links follow `/blog/:title/`. Check existing links before renaming. |
| `docs.md`, `docs/`, `_docs/`, `_layouts/doc*.html` | Legacy local documentation. The collection still has output enabled. Navigation now opens the separate docs domain. Audit inbound URLs before removing old content. |
| `tools.md`, `tools/*.md`, `_layouts/tool-redirect.html` | Compatibility links for retired tools, including themes, username generation, Snowflake and recommendations. Preserve each destination. |
| `_data/movie-ratings.yml`, `_data/movie-details.json`, `_plugins/film_details.rb` | Personal viewing records, local film metadata and build-time Wikidata fallback. |
| `watchlists/`, `cinema-movie-ratings.md`, `cinema-stats.md` | Annual watchlists, ratings and statistics pages. |
| `_layouts/cinema.html`, `_includes/film-dialog.html`, `assets/cinema.css`, `assets/cinema.js`, `assets/cinema-stats.js`, `assets/film-dialog.*` | Shared cinema interface, controls, visualisations and film details. Check all consumers after shared changes. |
| `src/index.js`, `wrangler.toml` | Separate Cloudflare Worker for upvotes using KV. The Pages workflow does not deploy this Worker. Verify current callers and live configuration before making changes. |
| `translate.py` | Separate translation helper using an external translation service. Inspect its inputs and writes before using it. It is outside the normal Jekyll build. |
| `CNAME`, `.github/workflows/jekyll.yml` | Custom domain and production Pages pipeline. An OS migration needs no DNS changes. |

## Completed work and maintenance decisions

- The main navigation contains About, Contact, Docs and Blog. Docs opens [docs.colfer.net](https://docs.colfer.net/) in a new tab or window with appropriate link protection. The old Tools tab was removed. The redirect pages keep existing bookmarks useful. This was the most recent change at handover.
- Recent cinema work introduced shared responsive controls, film dialogs, viewing dates labelled “Watched”, yearly introductions, colour-coded rating bars with a visible key and versioned cinema assets. Annual lists deliberately omit personal scores and score sorting. Keep scores on the dedicated ratings surface. Read the history in order because later commits refined earlier behaviour.
- The default layout reads the theme preference from browser storage and follows the system by default. Preserve readable light and dark styles. The footer revision uses a GitHub request and may be unavailable offline. Local previews can contact external services, including poster hosts. Do not assume every page is network-free.

### Updating cinema data

1. Confirm the title, viewing year, actual watched date, genres, rating and poster with Kieran’s records. Never invent a personal opinion, viewing date or rating. Follow the YAML shape already used in `_data/movie-ratings.yml`. Quote titles or values containing punctuation where necessary.
2. Check the appropriate `watchlists/cinema-watchlist-YYYY.html`. The files for 2022 through 2026 include hand-written movie cards alongside Liquid. A YAML change alone does not guarantee a matching card. Keep `watch_year`, the permalink and the `data-film` key consistent.
3. Details use a `year|title` key. Local JSON entries take precedence. The post-read plugin tries Wikidata for missing details and logs lookup failures. For a rewatch, distinguish the viewing year from the release year using the existing `release` or `wikidata` fields. Review ambiguous matches. The automatic fallback runs in memory and is not a replacement for committing verified local data.
4. Check the yearly list, film dialog, ratings and stats for the same title. For a new year, search for the preceding year throughout templates and scripts and check navigation, counts, empty states and chart labels. Test unavailable posters and missing metadata.

## Validation and publishing

There is no tracked automated test suite for this site at this snapshot. Run the production build, inspect warnings and exercise the changed pages locally. A green build does not verify the UI.

- Check phone and desktop widths, keyboard focus, tab order, theme changes across navigation and refresh, and long titles. Test About, Contact, Blog, a post, both feeds, privacy and the custom 404. Verify Docs opens separately and a retired tool goes to its intended docs URL.
- For cinema changes, test search, filters, available sorts, film details opening and closing, visible rating keys and yearly totals. Check the browser console and missing asset requests. Check that generated pages contain no private information.
- Use a clean branch such as `git switch -c codex/short-description` after updating main. Stage only named files, inspect `git diff --cached` and `git diff --cached --check`, then commit. Use a draft PR when review is requested.
- A push to main publishes the site. Only publish with authorisation. Fetch before integrating. If main advanced, inspect and safely integrate remote work, then repeat checks. For a clean fast-forward release, stop on any failure and replace the example branch below with the actual one.

```sh
git fetch origin
git switch main
git merge --ff-only origin/main
git merge --ff-only codex/short-description
git diff --stat origin/main..HEAD
git push origin main
```

Monitor [Deploy Jekyll site to Pages](https://github.com/PASSK3YS/PASSK3YS.github.io/actions/workflows/jekyll.yml) for the pushed revision. GitHub Actions installs the bundle, configures Pages, builds with the production environment and Pages base path, uploads the site and deploys it. Verify the affected live URLs and assets. Avoid force pushes. The separate docs workflow and Worker do not need redeploying for routine personal-site edits.

## Known limits and next steps

- No open production blocker was identified from this snapshot. This is not a full issue audit. Linux setup should be verified in the actual new checkout. The previous Windows session’s helper scripts and browser installations are outside Git.
- Missing film metadata, network-dependent lookups and mismatches between cards and YAML are maintenance risks. Verify the local result before diagnosing a deployment problem. Avoid testing live upvote writes as part of a preview.
- The first Linux task is to build this site, open a few representative pages and independently build the docs repository. Optional improvements include automated link and redirect checks and a film-data consistency check. These are proposals without implementation approval.
- New docs guides, recommendation changes, proposed contributing guidelines and the deferred Discord bot Part 3 belong to the other project. No pending personal-site feature was assigned at migration.

## Working style

Kieran prefers concise British English, natural wording and no em dashes in authored guides or change summaries. Keep the existing design unless a redesign is requested. Show a visual first when asked. Make controls clear on mobile, preserve privacy and accessibility and fact-check external claims. Keep personal content under Kieran’s control. Distinguish a draft, local commit, push and verified live release. Report checks honestly and identify any untested steps. A new session can begin by reading this file and the current repository state, then following Kieran’s latest request.
