# Income & Expense Calculator (Frontend Only)

Brief
- Simple client-side Income & Expense tracker built using plain HTML, Tailwind CSS, and vanilla JavaScript.
- Stores transactions in browser storage (localStorage) and provides summaries without any backend.

Tech stack
- HTML5
- Tailwind CSS (CDN or built)
- JavaScript (ES6+, no frameworks)
- Persistence: localStorage

Features
- Add, edit, delete transactions (income / expense)
- Transaction list with categories, amounts, dates, and notes
- Summary dashboard (total income, total expense, balance)
- Responsive UI built with Tailwind
- Optional basic "local user" store in localStorage (no authentication server)

Getting started

Quick (no build)
1. Clone repository
    git clone <repo-url>
2. Open
    open /path/to/project/public/index.html
    or serve the folder with any static server (live-server, VS Code Live Preview)

With Tailwind CLI (optional, for production)
1. Install (if using Tailwind build)
    npm install
2. Build CSS
    npx tailwindcss -i ./src/input.css -o ./public/styles.css --minify
3. Open public/index.html or serve with a static server

Project structure (suggested)
- /public
  - index.html
  - styles.css (generated or CDN)
  - /assets
  - /js
     - app.js
- /src (if building Tailwind)
  - input.css
- README.md

Usage notes
- Transactions persist in localStorage: clearing site data will remove them.
- For multi-device sync, integrate a backend or third-party storage.

Tooling & optional scripts
- live-server or serve for local static hosting:
  - npx serve public
  - npx live-server public
- Tailwind build (if used): npx tailwindcss ...

Deployment
- Deploy as a static site: GitHub Pages, Netlify, Vercel, or any static host.
- If using CDN Tailwind, simply deploy the public folder.
- If using a built Tailwind file, ensure styles.css is included in the deployed folder.

Testing & linting
- Add ESLint / Prettier and simple unit tests for JS logic if needed.
- Manual testing across browsers recommended (localStorage behavior varies with privacy settings).

Contributing
- Fork → feature branch → PR with description and tests.
- Follow project code style and keep changes focused.

License
- Add a LICENSE file (e.g., MIT) as appropriate.

Contact
- Add maintainer contact or project links in repository metadata.

Customize these notes to match the actual project files and build setup.
### No localStorage usage (in-memory only)

Use this mode when you do not want any client-side persistence. Transactions will only live in memory and are lost on page reload or navigation.

What to change
- Remove or disable any code that reads/writes localStorage.
- Initialize and keep transactions in a plain in-memory array.
- Update UI and README to clarify that data is not persisted.



