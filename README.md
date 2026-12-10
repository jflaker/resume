# Jeffrey Flaker — Web Resume

A one-page web resume for **Jeffrey Flaker, Senior IT Support Engineer**, built to be hosted with GitHub Pages at
<https://jflaker.github.io/resume/>.

Static HTML, CSS, and a small JavaScript file. No build step, no frameworks, no analytics or external requests.
Fonts (Inter and Geist Mono, both SIL Open Font License) are served from this repo.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content: header, summary, skills, experience timeline, GitHub projects, education |
| `style.css` | Light and dark themes, responsive layout, and the print stylesheet |
| `script.js` | Dark/light toggle (saved in `localStorage`), Download PDF button, terminal typing effect |
| `fonts/` | Self-hosted Inter and Geist Mono (`.woff`) |
| `assets/favicon.svg` | `>_` favicon |
| `preview/` | Local screenshots and print PDF for review only; leave this folder out when pushing |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Features

- Header with name, title, location (Fayetteville, Arkansas), email, and GitHub, plus a PowerShell-style terminal
  that types `PS> Get-Engineer -Name "Jeffrey Flaker"`.
- Skill chips grouped by area, five highlight stats, and an experience timeline.
- Project cards linking to the folders in [jflaker/WorkStuff](https://github.com/jflaker/WorkStuff).
- Dark/light toggle that remembers the choice; falls back to the system preference on first visit.
- **Download PDF** opens the browser print dialog (choose *Save as PDF*). The print stylesheet produces a clean,
  black-on-white, ATS-friendly two-page Letter resume: the terminal, navigation, buttons, and footer are hidden,
  skills become inline lists, and each job reads "Company | Title … dates".
- Accessible: semantic landmarks, skip link, visible focus rings, labelled toggle, WCAG AA contrast in both themes,
  and `prefers-reduced-motion` respected.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Publish (only after Jeffrey approves)

1. Create a public repo `jflaker/resume`.
2. Push the contents of this folder to `main` (`preview/` is excluded by `.gitignore`).
3. Repo **Settings → Pages → Build and deployment**: Source *Deploy from a branch*, Branch `main`, folder `/ (root)`.
4. The site goes live at <https://jflaker.github.io/resume/> within a few minutes.

## How to update

1. Edit `index.html` (content) and `style.css` (look).
2. Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000/.
3. Commit and push to `main`; GitHub Pages redeploys in a minute or two.

## Visitor counter

The terminal's retro Visitors odometer uses the free [Abacus](https://abacus.jasoncameron.dev/) counter API (key `jflaker-resume/visits`). It sets no cookies and loads no ads. It's the page's only outside request, and like any web service it sees each visitor's IP address. Each browser counts once per session. If the service is down, the counter shows zeros and nothing else is affected. To remove it, delete the Visitors row (`id="hit-count"`) in `index.html` and the counter block at the end of `script.js`.

## Content notes

- Source: Jeffrey's resume `Jeff_Flaker_Resume_2Page.pdf` (Sep 16 2026 version), plus the
  WorkStuff folder descriptions from his GitHub profile README.
- Public-safe: no phone number and no street address. No LinkedIn link yet (add one if Jeffrey provides the URL).
