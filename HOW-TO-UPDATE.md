# Updating the site

## What's where

- `index.html`: all the content (bio, papers, articles, education)
- `css/styles.css`: the design; colours and fonts are defined at the top
- `js/scripts.js`: phone menu, header, and the section highlight in the navigation
- `assets/img/`: portrait, skyline, favicon, and the preview image shown when the link is shared
- `assets/fonts/`: Newsreader and Schibsted Grotesk, hosted on the site itself (SIL Open Font License)

## Common updates

- **New CV:** the CV buttons open your Google Drive file. Upload the new CV as a new version of that same file in Drive (Manage versions), so the link keeps working. To use a different link, search `index.html` for `drive.google.com` (it appears three times).
- **New paper:** in `index.html`, copy one `<li class="pub"> … </li>` block under "Research" and edit the year, title, authors, journal, and the two DOI links (title and button).
- **In-press paper goes online:** link its title and add a "Read Paper" button; the comment in that entry shows where.
- **Each autumn:** update "fourth-year" in the bio at the top of the page.

## From the old site

`assets/img/profile.png` is no longer used and can be deleted. The old Bootstrap stylesheet and script are replaced by the new `css/styles.css` and `js/scripts.js`.

Note: if you open `index.html` straight from your computer in Chrome, the web fonts won't load (a browser rule for local files). They load normally once the site is online.
