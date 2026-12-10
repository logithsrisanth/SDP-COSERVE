# CoServe – SIH26089

**Project:** Cooperative Gig Services Platform for Household & Community Services

## Files
- `index.html` – website structure and page sections
- `styles.css` – responsive styling
- `script.js` – search, demo booking, provider registration, feedback and dashboard interactions

## Run locally
1. Download and extract `CoServe_SIH26089.zip`.
2. Open the extracted folder.
3. Double-click `index.html` to open it in a browser.
4. Internet is needed to load Bootstrap from its CDN.

## Publish with GitHub Pages
1. Create a **Public** GitHub repository, for example `coserve`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
5. Wait for GitHub Pages to publish. The project URL will usually be:
   `https://YOUR-USERNAME.github.io/coserve/`

## Demo features
- Search and filter service categories
- Submit household service booking requests
- Register service providers
- Save a local demo customer profile
- View requests and providers in the dashboard
- Change booking status
- Submit and view feedback
- Contact form confirmation

## Important limitations
This is a frontend academic prototype. Demo information is stored in the current browser using `localStorage`. It is not a production system: there is no real backend, shared database, secure authentication, identity verification, payment processing, live worker dispatch, or notifications. Data saved in one browser is not visible to another user or device. Do not enter real sensitive personal information into this demo.

## Technologies
HTML5, CSS3, Bootstrap 5, JavaScript, Browser localStorage.
