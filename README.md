# Java Backend Interview Tracker

A futuristic, single-page interview prep tracker with Google Sign-In gating.
The **Core Java Fundamentals** section is a free preview; all other sections
unlock after signing in with Google. Progress is saved locally in the browser.

## Deploy to GitHub Pages

1. Create a **new** GitHub repository (e.g. `java-prep-tracker`).
   > Do NOT commit the rest of the `MCP server` folder — it contains private
   > files. Only this `java-prep-site` folder should be pushed.
2. From inside this folder:
   ```bash
   git init
   git add index.html README.md login-logger.gs
   git commit -m "Java interview prep tracker"
   git branch -M main
   git remote add origin https://github.com/AnuragMalik07/java-prep-tracker.git
   git push -u origin main
   ```
3. On GitHub: **Settings -> Pages -> Source: `main` / root -> Save.**
4. Your site goes live at:
   `https://anuragmalik07.github.io/java-prep-tracker/`

## Configure Google Sign-In

1. Google Cloud Console -> **APIs & Services -> Credentials -> Create OAuth client ID**
   (type: **Web application**).
2. Under **Authorized JavaScript origins** add:
   - `https://anuragmalik07.github.io`
   - `http://localhost:5500` (for local testing)
3. Copy the Client ID and paste it into `index.html`:
   ```js
   const GOOGLE_CLIENT_ID = "YOUR_ID.apps.googleusercontent.com";
   ```

## Private email logging (only you can see logins)

See `login-logger.gs` for the Google Apps Script setup. Once deployed, paste the
Web App URL into `index.html`:
```js
const LOGIN_LOG_ENDPOINT = "https://script.google.com/macros/s/.../exec";
```
Every sign-in then appends a row (email + timestamp) to a Google Sheet in **your**
Drive that no visitor can read.

## Security note

This is a static site, so the content gate is client-side and can be bypassed by a
technical user via browser dev tools. It stops casual viewing. For hard access
control, the content would need to be served from a backend after verifying login.
