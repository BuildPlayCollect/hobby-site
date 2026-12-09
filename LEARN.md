# How This Site Works (a beginner's tour)

Read this top to bottom once. It explains every folder, so you know where to look when you want to change something.

## The big idea

This site is built with **Astro**. You write articles as plain text files. When you run `npm run build`, Astro reads those files, pours them into page templates, and produces a folder of finished web pages (`dist/`). A host like Cloudflare Pages just serves that folder to visitors.

```
your article (.md)  +  page template (.astro)  →  finished page (.html)  →  visitor's browser
```

## The folders

| Path | What it is | When you'd touch it |
|---|---|---|
| `src/content/articles/` | **Every article**, one `.md` file each | Every time you write or edit an article |
| `src/data/site.ts` | The **site menu**: hobbies, content types, site name | Adding a hobby, renaming the site |
| `src/content.config.ts` | The **rules** every article must follow | Adding a new article field (e.g. a cover image) |
| `src/pages/` | **One file = one web address** | Adding a page like /shop |
| `src/layouts/Base.astro` | The **frame** around every page: header, menu, footer | Changing the menu or footer |
| `src/components/` | **Reusable pieces**: article cards, ad slots | Changing how cards or ads look |
| `src/styles/themes/comic.css` | The **look** (the "comic" design): fonts, colors, outlines, spacing | Restyling the site, or adding a new design next to it |
| `astro.config.mjs` | Site **settings** | Setting your real domain |
| `package.json` | The **tools** this site needs | Rarely |

## Writing an article

Make a new file in `src/content/articles/`, for example `tamiya-beginner-kits.md`. The file name becomes the web address (`/articles/tamiya-beginner-kits`).

The top part between the `---` lines is the **frontmatter**: facts about the article.

```markdown
---
title: "The Best Tamiya Kits for Beginners"
description: "One sentence shown on cards and in Google results."
hobby: tamiya          # beyblade, tamiya, keyboards, tcg, consoles or esports
type: guide            # history, brand-profile, guide, where-to-buy, new-release, giveaway or interview
author: Echo
date: 2026-10-15
featured: false        # true puts it in the big slot on the home page
---

Your article starts here. Use ## for section headings.
```

That's it. The article automatically shows up on the home page, its hobby page (`/tamiya`) and its type page (`/guides`).

## Writing in the browser (Pages CMS)

You don't have to edit files by hand. Go to https://app.pagescms.org, sign in with GitHub and open `hobby-site`. You'll see an **Articles** list and a form for each article: title, hobby, type, date, cover image and the article itself.

When you click **Save**, Pages CMS saves the article as a `.md` file in GitHub for you, exactly like the ones in `src/content/articles/`. Cloudflare sees the change and the live site updates about a minute later.

The form is defined in `.pages.yml`. If you ever add a new hobby to `src/data/site.ts`, add it to the hobby list in `.pages.yml` too.

## How pages get made

- `src/pages/index.astro` is the home page (`/`).
- `src/pages/about.astro` is `/about`.
- `src/pages/[section].astro` uses square brackets, which mean "fill in the blank". It makes **13 pages from one file**: one per hobby and one per content type.
- `src/pages/articles/[id].astro` makes one page per article file.

## Night mode and colors

The moon/sun button in the header switches night mode. It works by swapping the color variables at the top of `src/styles/themes/comic.css`: the light values are under `:root`, the dark ones under `:root[data-theme="dark"]`. To change the site's colors later, edit those two blocks.

- **Light mode** is white with cyan (`--accent: #0e7490`, a deep cyan dark enough to read as text).
- **Dark mode** is a soft slate blue (`--bg: #1c2532`), not pure black, which is easier on the eyes. Cyan stays the main color and **amber** (`--wiki: #fcc85a`) is the second color, used for wiki words so they stand out from normal links.

## The wiki (words that lead somewhere)

Each file in `src/content/wiki/` is one term, like `ratchet.md`. It has a `title`, a `hobby`, a one-line `summary` and optional `aliases` (other spellings).

You never add wiki links by hand. When the site builds, `src/lib/rehype-wiki-links.mjs` reads every article, finds the first time each term appears, and turns it into a link. Two rules keep it tidy:

- It only links terms from the article's own hobby (so "Switch" in a Tamiya article isn't sent to keyboards).
- Matching is case-sensitive, so "a bit of" is not linked to the Beyblade **Bit**.

Hovering a wiki word shows its summary; clicking opens its page, which lists every article that mentions it. In Pages CMS, add new terms under **Wiki terms**.

## Carousels

The big headline slider at the top of the home page and the sideways rows under each hobby both come from `src/components/Carousel.astro`. You never fill them by hand: `src/pages/index.astro` picks the featured article plus the newest article from each hobby for the headlines, and the 8 newest per hobby for each row. Publish an article and it shows up in the carousel on the next build.

The headline slider moves on its own every 6 seconds and stops while someone hovers, taps or tabs into it (and for readers who've asked their device to reduce motion). On phones readers swipe; on bigger screens they also get ‹ › buttons.

## Tournament rules

Each file in `src/content/rules/` is one rulebook summary, shown at `/rules/<file-name>`. The `scope` field says where the rules come from:

- **official**: the organizer's own rulebook (Takara Tomy, Tamiya, Play! Pokémon...). `sourceUrl` links it, and the twice-weekly update routine re-checks it and proposes changes when the rulebook changes.
- **community**: a fan organization's published rulebook, like the World Beyblade Organization's.
- **local**: your community's own rules. Add these in Pages CMS under **Tournament rules**, pasting the copy your community gives you. The routine never rewrites local rules; it only points out where they differ from the official ones.

Every rules page shows "Last checked", and the footer links the [editorial standards](/standards) page that explains how we fact-check.

## Beyblade X parts list

`/beyblade/parts` lists every Blade, Ratchet and Bit across the Basic, Unique and Custom Lines, plus the Custom Line (CX) Blade parts: Lock Chips, Main, Assist, Metal and Over Blades. The parts live in **one file**, `src/data/bx-parts.yaml`: each part is a few lines (kind, line, name, Hasbro name or abbreviation). To add a part, copy an entry, change it, and give it a new `id`. The page, its counts, its filters and the site search all update themselves. The rare BX/UX/CX-00 releases are listed in `src/data/bx-special-editions.ts`, one line each with the product code and name.

## Search

Press `/` or the magnifier button. `src/pages/search.json.ts` writes a small list of every article and wiki term when the site builds, and the search box filters that list in the reader's browser. No search service or account is needed.

## Newsletter

The sign-up box above the footer (and the `/newsletter` page) comes from `src/components/Newsletter.astro`. The emails themselves are stored and sent by **Kit** (kit.com). To switch it on, create a form in Kit, copy its address and paste it into `NEWSLETTER_FORM_ACTION` in `src/data/site.ts`.

## Ads

`src/components/AdSlot.astro` holds the ad spaces you see as striped boxes. When you sign up for an ad service, the ad code goes in that one file and flipping `SHOW_ADS` to `true` turns ads on everywhere.

## Running it on your own computer (optional)

1. Install [Node.js](https://nodejs.org) (the LTS version) and [VS Code](https://code.visualstudio.com).
2. Open this folder in VS Code, then open its Terminal (View → Terminal).
3. Run `npm install` once. This downloads Astro.
4. Run `npm run dev` and open http://localhost:4321. The page updates every time you save a file.

## Part photos

Each part on the parts list can show a small photo. In Pages CMS, open **Part photos**, click **Add an entry**, type the part's full name as the list shows it (e.g. `DranSword`, `Flat` or `Free`), or a Ratchet's number (`3-60`), upload the photo, describe it, and fill in the credit. The photo appears next to the part on the next deploy. Always spell the name in full: short codes like "F" belong to several parts (the Flat Bit, the Free Assist Blade and the Flow Over Blade), but full names never repeat. If the name doesn't match a part, the site won't update and the build log says which photo to fix.

Only use photos you took or have permission for (see the image rules in the project files). Wiki and shop photos are someone else's.

## Drafts

Every article has a **Draft** switch in Pages CMS. While it's on, the article stays off the site: no page, no cards, no search result. New articles start as drafts, so you can save half-finished work safely. When the article is written and every fact is checked, switch Draft off and save; it goes live on the next deploy. The 7 starter sample articles are kept as drafts for reference.

## Article checks (catching slips before you merge)
Every pull request that changes an article runs **Article checks** on GitHub (`.github/workflows/article-checks.yml`). Pages CMS saves to main run it too.
- **Red ❌ means fix it first:** no Sources list, no outside links in the text (so no fact can be traced), a leftover TODO or "[citation needed]", a picture with no description, or a link that doesn't open.
- **Yellow notes are heads-ups:** spelling, length outside 500 to 1,200 words, a title or description too long for Google.
- See the notes on the PR's "Files changed" tab (next to the line), or open the check and click **Summary**.
- A real name flagged as a spelling mistake (a brand, a part, a player)? Add it to `hobby-words.txt`.
- Run it yourself with `npm run check:articles`. Drafts are skipped.
- It can't tell whether a fact is *true*. That still needs a person reading the source.

## Google and SEO

Every page tells search engines its title, description, official address (canonical) and share picture; articles also tell Google they're articles, who wrote them and when (all in `src/layouts/Base.astro` and `src/pages/articles/[id].astro`). `public/robots.txt` lets search engines read everything and points them to the sitemap. The default share picture is `public/share-preview-v3.png` (give it a new name whenever it changes, because Facebook keeps old pictures by name); an article with a cover image uses its cover instead. The full checklist for articles and the one-time Google Search Console steps are in the project's `resources/seo-guide.md`.

## Esports rosters and the map planner

The VALORANT, League of Legends, TFT and Dota 2 hubs each have a page with every Agent, champion or hero, and VALORANT has a map planner. Their names, roles and icons are saved in `src/data/esports/` (the lists) and `public/images/esports/` (the pictures), so the site never depends on another site being up.

To update them after a patch adds a new champion, agent or map, run `npm run esports:data`. It reads each game's own data feed (Riot's Data Dragon for League and TFT, valorant-api.com for VALORANT, dota2.com for Dota 2), downloads only the new pictures, and rewrites the lists. When a new TFT set starts, it finds the new set by itself.

The game logos (next to each game's name) are Riot's press-kit logos and Valve's logo from dota2.com, in `public/images/esports/logos/`. Riot's rules say to use them unedited and to keep Riot's notice on the page, which the hubs do.

## Hobby FAQs (beginner questions)

Every hobby page ends with "beginner questions" that fold open when tapped. They live in one file per hobby, in `src/content/faq/` (for example `tamiya.yml`). The easy way to edit them is Pages CMS, under **Hobby FAQs**.

- **Answers:** 2 or 3 short sentences in our voice. Write a link as `[words](https://...)` and bold as `**words**`. Nothing else is turned into formatting, so the page can't break.
- **Sources:** add one for every fact, the same as in an article. They're gathered into the Sources box under the questions, and each site is shown only once.
- **Answers last checked:** set it to today whenever you re-check the answers. The date shows in the Sources box.
- **Behind the scenes:** `src/components/HobbyFaq.astro` draws the section, and `src/lib/faq-text.ts` turns the links and bold into HTML. The hobby page also tells Google what the questions are (FAQPage data). Google mostly stopped showing FAQ drop-downs in search results in 2023, so the real win is answering the questions beginners actually search for.

## Unmatched matchups (good and tough)

Every fighter page has a "Good and tough matchups" box. The numbers live in `src/data/unmatched-matchups.json` (one entry per fighter: total games, then up to 3 good and 3 tough opponents with wins, losses, games and win %). `src/lib/unmatched-matchups.ts` turns those ids into real fighters for the page and holds the source name and "checked" date.

They come from each fighter's page on Tabletop League (tabletopleague.com/games/unmatched/stats/characters). Rules: only pairs with 20+ real games, good = 55%+ wins, tough = 45% or less. To refresh, re-read those pages, update the JSON and change the `checked` date in the lib file.

## Riftbound card pages

Under the Riftbound hub there's a page for every card (`/tcg/riftbound/cards/...`), one card list per set, a sets table, Legends, Battlefields and a Search page. All of them are built from one file, `src/data/riftbound/cards.json`.

- **Where the cards come from:** the free [RiftHunt card API](https://rifthunt.com/api/), a fan-made Riftbound database. `npm run riftbound:data` downloads the whole card list in one go (plus one request per set for the picture links, a second apart, so we're gentle on their server) and rewrites the JSON. Run it after a new set comes out; once a day at most.
- **Pictures:** not saved on our site. Each card stores links to RiftHunt's picture server (images.rifthunt.com) and readers' browsers load them from there. 1,700+ card pictures would make the site too big.
- **How 1,725 pages appear from one file:** `src/pages/tcg/riftbound/cards/[set]/[num]/[slug].astro` is one template. Its `getStaticPaths()` hands Astro every card, and Astro builds one page per card. Square brackets in a file name mean "fill this in for each item".
- **Search:** `cards.json.ts` builds a small list of every card at `/tcg/riftbound/cards.json`. The Search page downloads it once and filters it in the reader's browser, so typing is instant and nothing is sent anywhere.
- **Card symbols:** card text has codes like `:rb_energy_2:` and `[Tank]`. `cardTextHtml()` in `src/lib/riftbound.ts` turns them into little labels and bold keywords.
- **Riot's rules:** every card page keeps Riot's "Legal Jibber Jabber" notice and credits RiftHunt. Riot's policy prefers card pictures from its own API; we chose RiftHunt anyway, so if Riot ever asks, these are the pages to change. No prices or shop links are shown.

## Outside links open in a new tab

Every link to another website opens in a new tab, so readers don't lose their place on our site. Two pieces do this:

- **Articles:** `src/lib/rehype-external-links.mjs` adds `target="_blank"` while the site builds.
- **Everything else** (hubs, card pages, tools, the footer): a few lines in the script at the bottom of `src/layouts/Base.astro` find every link whose address isn't buildplaycollect.com and mark it the same way when the page opens. It also catches links a page adds later, like search results.

Both add `rel="noopener noreferrer"`, which stops the other website from being able to control our tab.

## Riftbound deck builder (preview)

`/tcg/riftbound/deck-builder/` lets readers build a deck in their browser. Pick a Legend and the card list shows only the cards that deck may use. A checklist then checks the deck against the official deck rules (Core Rules section 103): Chosen Champion, 40+ cards, no more than 3 of a card, the Legend's colours only, at most 3 Signature cards, 12 runes, 3 different Battlefields, and no cards banned in Standard.

- **Card list:** `src/pages/tcg/riftbound/builder.json.ts` makes `/tcg/riftbound/builder.json` (one entry per card). `npm run riftbound:data` also saves the Standard ban list now.
- **Share links:** the whole deck is written into the address after `#` (for example `#l=ogn-255&c=ogn-119&m=ogn-097*3`), using each card's set and number. Nothing is sent to us.
- **Saved decks:** kept in the reader's own browser (localStorage), so they don't follow them to another phone. The share link does.
- **Copy as text:** gives the same plain list format Riftwatch and other deck sites use.

## The "Jump to" menu and the Riftbound tabs

Long pages (learn-to-play pages, game hubs, Pokédex pages, Unmatched) share one menu: `src/components/JumpNav.astro`. You give it a list of links, like `<JumpNav links={[{ href: '#rules', label: 'Rules' }]} />`.

- It **sticks** under the site header while you scroll, so every section is one tap away.
- The section you're reading **lights up**. A small script checks which section's heading has scrolled past the menu.
- On a phone it's **one row you swipe**, with a fade on the right edge as a hint, instead of three or four rows of buttons.
- `html:has(.jump)` adds extra `scroll-padding-top`, so jumping to a section doesn't hide its heading under the menu.

The Riftbound pages share a tab menu instead (`src/components/riftbound/CardsHead.astro`): big tabs with small line pictures, with the page you're on filled in. It's on the Learn to Play page too, so the whole Riftbound section has the same menu.

The Learn to Play page now shows example cards (from RiftHunt, like the card pages) in four places: "What's in your deck", "How to read a card" (numbered pins placed with `left`/`top` percentages over the picture), the six runes, and the card types. The table layout and the score track are plain HTML and CSS.

## Deck builder pictures, and Next/Previous that stays in its list

The deck builder now goes in four steps, with a "Steps" menu (the same `JumpNav` as other pages) to hop between them:

1. **Legend**: a gallery of all Legend cards, with a search box and colour buttons. After you pick one, the gallery folds away into one small "Your Legend" box with a "Change Legend" button.
2. **Chosen Champion**: picture tiles of the champions that match your Legend.
3. **Add cards**: tap a card to add it, tap the round − on it to take one away. The type buttons show how many you have, like "Runes 4/12".
4. **Your deck**: a progress bar to 40 cards, the rules checklist, small card pictures in the list, and the save/share buttons.

On a phone a bar at the bottom jumps between **Cards** and **your deck**.

One thing to know: pictures and buttons that the page's script makes after it loads (like the champion tiles) don't get Astro's normal "scoped" styles, because Astro only tags the HTML it writes itself. That's why their CSS is wrapped in `:global(...)`.

Card pages opened from **Legends**, **Battlefields** or **Search** now get `?from=legends` (or `battlefields`, `search`) on the end of their address. A small script on the card page reads it and points Next/Previous at the neighbours in that list instead of the set, lights up that tab, and makes the breadcrumbs lead back to the list. Search remembers its results in `sessionStorage` (this browser tab only) so the card page knows the order.

## The brand logo (December 2026)

Echo designed the Build Play Collect logo and brand guide. The site uses it in these places:

- **Header and footer:** `public/brand/bpc-logo-192.png` (the primary horizontal logo). The CSS uses the picture as a *mask* (a stencil): the logo's shape cuts a hole and the theme colour shows through. That's how the logo changes colour with the colour theme without anyone redrawing it. The colour is the `--logo` setting in `blend.css`: the theme's strong colour on light pages, its bright colour on dark pages and in the footer, and the brand's own Arcade Ember orange in Retro.
- **Page background:** the box-head pattern from the brand guide, `public/brand/pattern-boxes-mask.png`, also used as a stencil, in the theme colour at about 5% strength so text stays easy to read (`body::before` in `blend.css`).
- **Tab icon and phone home-screen icons:** `public/favicon-48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. These follow the guide's Favicon page: the octopus mark on a Blueprint Slate (#4b607f) tile.
- **Share picture:** `public/share-preview-v3.png`, the primary logo on Midnight Vault (#0b1426), like the guide's first page.

Rule: the logo's shape is never redrawn, cropped, squashed or stretched; it only gets bigger or smaller (the CSS keeps its `aspect-ratio`). Its colour only changes to the theme colours, which Echo chose in December 2026. If a spot needs a version that isn't in the guide, ask Echo for one instead of making it. Why the PNG and not the SVG? The primary SVG export links three letters (B, D and O) to separate picture files, so on its own it shows broken letters.
