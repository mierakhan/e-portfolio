# GitHub Pages — Deployment Preparation

Status as checked in the local environment:

| Item | Result |
|---|---|
| Local git repository | **Not initialised** before preparation (now prepared by this build) |
| Existing remotes | None found (no remote was created) |
| Branch | `main` (created locally) |
| Git version | 2.53.0.windows.3 |
| Git identity | configured (`mierakhan`) — **verify** the email before publishing |
| GitHub CLI (`gh`) | **Not installed** |
| SSH keys | No `id_*` keys found in `~/.ssh` |
| Git credential helper | None configured |
| GitHub authentication | **Not available from the terminal in this environment** |

No credentials or tokens were accessed, printed or stored. No remote was created and no
existing repository was overwritten.

## The site is ready for GitHub Pages

GitHub Pages only needs static files at the repository root. Everything here is relative-path
HTML/CSS/JS with no build step, and `.nojekyll` is included so every folder is served as-is.

## Option A — GitHub Desktop (installed on this machine) — shortest safe route

1. Open **GitHub Desktop** and sign in (if not already signed in).
2. **File → Add Local Repository…** → select
   `C:\Users\nsham\Documents\The-Exhibition`.
3. Click **Publish repository**. Name it `the-exhibition`; uncheck *Keep this code private*
   (GitHub Pages on free accounts needs a public repository).
4. Open the repository on github.com → **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**;
   Branch: `main`, folder: `/ (root)` → **Save**.
6. Wait 1–3 minutes. The site appears at
   `https://<your-github-username>.github.io/the-exhibition/`.

GitHub Desktop handles authentication so no tokens need to be typed anywhere.

## Option B — GitHub CLI

```
winget install --id GitHub.cli
gh auth login          # choose GitHub.com → HTTPS → Login with a web browser
cd C:\Users\nsham\Documents\The-Exhibition
gh repo create the-exhibition --public --source . --remote origin --push
gh api -X POST repos/:owner/the-exhibition/pages -f "source[branch]=main" -f "source[path]=/"
```

Then confirm in **Settings → Pages** that the source is `main` / root.

## Option C — Manual

Create an empty public repository on github.com (do **not** initialise it with a README),
then follow the "push an existing repository" instructions GitHub shows, using this folder.
Enable Pages as in Option A steps 4–6.

## Backup archive

A zip of the site (without `.git`, reference files, `docs/reference/` and test files) is at:

`C:\Users\nsham\Documents\The-Exhibition\The-Exhibition-GitHub-Pages.zip`

It contains 44 entries (12 HTML pages, four site stylesheets plus font declarations, JavaScript,
four font files, background and door image assets, licences, docs) and passes a zip integrity check. It is ignored by git and not deployed.

## Post-deployment checks

- Open the Pages URL and confirm the homepage loads with fonts and grain texture.
- Click **Index**, open a section, use Previous/Next to walk all ten sections.
- Check one deep link (e.g. `/projects.html`) and the 404 fallback (GitHub serves 404.html
  if added later).
- If assets appear unstyled, confirm Pages is deploying from `/ (root)` and that
  `.nojekyll` was committed.

## If you want the push done from this session

The blocker is GitHub authentication only. Install/sign in to GitHub CLI in a terminal
(`gh auth login`) or grant GitHub Desktop access, then ask me to create the repository and
push — I will not ask for a password or token in chat.
