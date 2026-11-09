# SEO: how it works and what the owner does

## What the build does (nothing to run by hand)
`npm run build` -> `scripts/prerender.mjs` writes a real HTML page (title, description, one canonical, Open Graph, JSON-LD, readable content) for every public page into `dist/`, plus `sitemap.xml` and `robots.txt`:

| URL | Source |
|---|---|
| `/` | home (WebSite + Organization JSON-LD); this file is also what Cloudflare serves for any path without a file |
| `/exams`, `/exams/<id>` | exam catalogue + info files (FAQ + breadcrumb JSON-LD) |
| `/faq` | `src/lib/faq.ts` (loaded through Vite so prices come from `paywall.ts`) |
| `/practice`, `/practice/<exam>`, `/practice/<exam>/pyq` | `content/index.json` (chapters, counts, past-paper list) |
| `/practice/<subject>/<chapter>` | chapters with >= 25 questions in some exam (`MIN_CHAPTER_QUESTIONS`) |
| `/learn/<exam>`, `/learn/<exam>/<subject>/<chapter>` | `public/learn/index.json` (LearningResource JSON-LD, PDF link, sheet thumbnail as share image) |
| `/exams/<id>/guide/<gid>` | the exam info file's `guides` |
| `/mocks`, `/tests`, `/learn`, `/privacy`, `/terms`, `/refunds`, `/contact`, `/delivery` | `plainPages()` in `prerender-lib.mjs` (text from `business.ts` / `paywall.ts`); without a file these were served the home page's title and description |

New exams, papers, chapters and cheat sheets appear in the sitemap on the next deploy by themselves.

In the browser, `src/lib/useSeo.ts` (`RouteSeo`) sets the canonical and robots tag from the address, so routes with no prerendered file never claim to be copies of the home page. Private pages (`/account`, `/dashboard`, `/bookmarks`, `/login`, `/mock`, `/test`, `/result`, `/tests/*`, `/exams/<id>/unlock`) and the 404 page are `noindex`. They are deliberately NOT in `robots.txt` Disallow: a blocked page can never show its noindex tag.

`public/_headers`: `X-Robots-Tag: noindex` on `/content/*` and cheat-sheet zips (data, not pages), short cache on sitemap/robots, `nosniff` + referrer policy everywhere. `favicon.ico` (48 px) is in `public/` for Google and Bing.

## Rules to keep
- Titles aim for `TITLE_MAX` = 65 chars (`fit()` in `prerender-lib.mjs` tries shorter wording, never a shorter name: a clipped title is still right, "Engineering" for "Engineering Mechanics and ..." is not). Chapter titles use the exam's short label (`taxonomy.exam_syllabus[id].short`).
- **Titles and descriptions must be unique. After every build run `npm run seo:audit`** (in `web/`): it fails on duplicate titles/descriptions, a page with no `<h1>` or not exactly one canonical, a description under 50 or over 160 chars, and a sitemap URL with no prerendered file. Long titles are only counted. Twin chapters (`phy/kinetic-theory` vs `phy/jamph-kinetic-theory`) are told apart by `chapterTitle()` levels 1-2 (top exam, then subject); `prerender.mjs` raises a page's level only while its title still collides.
- A new route that search engines may index needs a prerendered page (add it to `plainPages()` if it has no data of its own) AND an entry in the sitemap; the audit catches the second miss.
- Every prerendered page carries `<meta name="prerender-path">`. While the visitor is still on that exact page (a crawler always is), `useTitle` leaves the title written for search alone; the shorter tab title ("Pricing · Prep Vault") only applies after in-app navigation (`onServedPage` in `useSeo.ts`).
- Never add a canonical to `index.html`: `fillTemplate` writes it (a leftover one made every exam page carry two, one pointing at `/`).
- Question text of locked questions is NOT in any page (paywall). Adding question-level pages would need an owner decision about the free rule first.

## Owner checklist (once, after the deploy that contains this)
### Cloudflare (dashboard, prepvault.online)
1. **Security > Bots**: turn OFF "Block AI bots / AI Scrapers and Crawlers" and "Managed robots.txt" if they are on (they can rewrite robots.txt and block crawlers). Keep Bot Fight Mode; Googlebot/Bingbot are verified and pass.
2. **Rules > Redirect Rules**: `www.prepvault.online/*` -> `https://prepvault.online/$1` (301), and add the `www` DNS record (proxied) so it resolves. Search engines must see ONE host.
3. SSL/TLS > Edge Certificates: "Always Use HTTPS" on.

### Google Search Console (search.google.com/search-console)
1. **Add property > Domain** `prepvault.online`, verify with the DNS TXT record (Cloudflare DNS > Add record > TXT, paste the value). Domain property covers http/https/www at once.
2. **Sitemaps** (left menu) > enter `sitemap.xml` > Submit. Status must say "Success"; "Discovered URLs" should be ~1,000.
3. **URL Inspection** (top bar): paste `https://prepvault.online/`, wait for the result, click **Request indexing**. Repeat for `/exams`, `/practice`, `/faq`, `/exams/jee_main`, `/exams/neet_ug`, `/practice/jee_main/pyq`, `/learn/jee_main` (the quota is ~10/day; the sitemap covers the rest).
4. On a few URLs press **Test live URL** > "View tested page": check the screenshot and that "User-declared canonical" equals the page's own address.
5. After 3-7 days: **Pages** report. Look at "Why pages aren't indexed". "Crawled, currently not indexed" on `/practice/...` chapter pages is normal at first; it clears as the site gains links and trust. "Duplicate, Google chose different canonical" on a handful of chapter pages is expected (the taxonomy has near-twin chapters such as `phy/electrostatics` and `phy/jamph-electrostatics`).
6. **Settings > Users and permissions**: add a second owner so the property is not lost with one account.
7. Weekly for the first month: **Performance** (queries, pages), **Pages**, **Core Web Vitals**, **Enhancements** (Breadcrumbs, FAQ, Logo errors).

### Bing Webmaster Tools (bing.com/webmasters)
1. **Import from Google Search Console** (sign in with the same Google account): it brings the site and the sitemap over with no extra verification. Also covers DuckDuckGo, Yahoo, Ecosia (they use Bing's index).
2. **Sitemaps** > check `https://prepvault.online/sitemap.xml` is listed.
3. After each deploy run `npm run indexnow` (in `web/`, after `npm run build`): it pings Bing/Yandex with every URL. The key file `public/e80e6d06621e7c615d7dc71301d998aa.txt` is already live; Bing Webmaster > IndexNow shows the submissions.

### Off-site (the part code cannot do)
Rankings for "JEE Main previous year papers" need links. Cheapest wins: a Google Business-style profile does not apply; instead share the free cheat sheets (`/learn/jee_main/...`) in Reddit r/JEENEETards, Telegram/WhatsApp study groups, Quora answers and YouTube descriptions; ask coaching YouTubers and bloggers to link a chapter page. Add `https://prepvault.online` to the Instagram/YouTube/Telegram profiles. Expect 2-8 weeks before pages rank, longer for competitive exam keywords.

## Verify after deploy
- `curl -s https://prepvault.online/robots.txt` shows our file (no Cloudflare "Content-Signal"/AI block lines).
- `curl -sI https://www.prepvault.online/` is a 301 to the apex.
- `curl -s https://prepvault.online/exams/jee_main | grep -c 'rel="canonical"'` prints 1.
- Rich Results Test (search.google.com/test/rich-results) on `/faq` and a `/learn/...` sheet page.
- PageSpeed Insights on `/` and `/practice/jee_main`: check LCP and CLS (not changed by this work).
