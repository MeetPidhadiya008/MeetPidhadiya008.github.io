# Meet Pidhadiya — Developer Portfolio

Live at: **https://meetpidhadiya008.github.io/**  
Resume: **https://meetpidhadiya008.github.io/resume.html**

## Highlights

- **Automatic GitHub Project Sync:** New public repositories pushed to [`@MeetPidhadiya008`](https://github.com/MeetPidhadiya008) appear automatically in the Projects grid with category inference, tech tags, and on-demand `README.md` descriptions.
- **Easy & Secure Resume Updates (`update-resume.bat`):**
  - **Swap with a new PDF in 10 seconds:** Drag and drop any new `.pdf` resume onto `update-resume.bat` (or double-click it and choose Option 1). It validates the PDF (`%PDF-` header & 10 MB max), copies it to `assets/resume.pdf`, switches `data/resume-data.js` to PDF mode, and publishes straight to GitHub Pages.
  - **Or edit the structured HTML resume:** Update fields in `data/resume-data.js` and run Option 3 in `update-resume.bat`.
- **Hardened & Read-Only:** Strict Content-Security-Policy (CSP), zero inline JS/CSS, XSS-safe DOM rendering (`textContent`), `rel="noopener noreferrer"` on external links, and no public upload/edit endpoints — only `@MeetPidhadiya008` can update this site.

## Local Run

- Double-click `start-portfolio.bat` or run `python server.py` and open `http://127.0.0.1:8000`.
