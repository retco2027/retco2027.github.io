# RETCO-VII (2027) — Conference website

Static site for the 7th National Conference on **REcent Trends in the study of Compact Objects: Theory and Observation**, IIT Hyderabad. It's plain HTML/CSS/JS with no build step and is ready for GitHub Pages.

## Folder structure

```
index.html              page layout (sections)
assets/js/config.js     ← ALL content lives here — edit this file
assets/js/main.js       builds the page from config.js
assets/css/style.css    theme (colours at the top under :root)
assets/img/             logos, speaker photos, gallery images
.nojekyll               tells GitHub Pages to serve files as-is
```

## Updating content

Open `assets/js/config.js` and replace every `TODO`. Things you'll typically change:

- `dates`, `startDate` (drives the countdown), `organiser`
- `registrationLink`, `abstractLink`, `brochureLink`. A button only appears once its link is filled in.
- `importantDates`, `fees`, `soc`, `loc`, `contactEmail`
- `speakers` and `programme`. While these are empty, the site shows "to be announced".
- `logos`. Drop the image files into `assets/img/` and list them here.
- `announcement` is the orange bar at the top. Set it to `""` to hide it.

To check your changes locally, open `index.html` in a browser.

## Publishing on GitHub Pages

1. Create a repository on GitHub, for example `retco2027`.
2. Upload all these files (keeping the folders) to the `main` branch, or run:
   ```bash
   git init && git add . && git commit -m "RETCO-VII site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/retco2027.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to `main` and folder to `/ (root)`, then click **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/retco2027/`.

**Tips**
- If you name the repository `<your-username>.github.io`, the site is served at the root URL.
- For a custom domain such as `retco2027.iith.ac.in`, add a `CNAME` file containing the domain, then ask IITH's computer centre to add a DNS CNAME record pointing to `<your-username>.github.io`.
- To re-theme the site, change `--accent` and the other colours at the top of `style.css`.
