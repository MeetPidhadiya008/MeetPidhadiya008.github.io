# Meet Pidhadiya — Developer Portfolio

A read-only, recruiter-ready personal developer portfolio that **automatically syncs public GitHub repositories** from `@MeetPidhadiya008` and includes an embedded Resume page.

## Highlights

- **Automatic GitHub Project Sync:** Whenever a new public repository is created or pushed on [`https://github.com/MeetPidhadiya008`](https://github.com/MeetPidhadiya008), the portfolio automatically fetches it from GitHub's public API on page load, infers its category and tech stack, reads `README.md` highlights on demand, and displays it in the Projects grid with zero manual edits required.
- **Locked Read-Only Design:** All client-side and server-side editing controls are removed (`POST /api/portfolio` blocked), preventing any third-party visitor from modifying portfolio data.
- **Dedicated Resume Page (`resume.html`):** Accessible directly from the **Resume** button in the navigation bar, complete with clickable links and one-click **Download / Print PDF**.
- **Interactive Filtering & Case Studies:** Filter projects by category, toggle Featured projects, search by keyword/tech stack, switch Dark/Light theme, and open detailed Case Study modals.

## Quick Start

- **Windows Launcher:** Double-click `start-portfolio.bat` (opens `http://127.0.0.1:8000`).
- **Terminal:** Run `python server.py` and visit `http://127.0.0.1:8000`.
- **Direct / Static Hosting:** Deploy directly to GitHub Pages, Vercel (`vercel.json` included), or Netlify — GitHub auto-sync works completely client-side via HTTPS.
