# Astar Aqua website

Static website for https://astaraqua.com.au (built from the Astar Aqua v5 design).

## Upload to GitHub Pages
1. Upload everything in this folder to the root of your repository, including the hidden files `.nojekyll` and `CNAME`.
2. In the repository, go to **Settings › Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Under **Custom domain**, enter `astaraqua.com.au` and tick **Enforce HTTPS** once it becomes available.
4. At your domain registrar, point the domain at GitHub Pages (A records for the root domain and a CNAME record for `www`, as listed in GitHub's Pages documentation).
5. Once live, add the site to Google Search Console and submit `https://astaraqua.com.au/sitemap.xml`.

## Files
- `index.html` – the whole page, with all text in the HTML
- `assets/site.css`, `assets/site.js` – styles and the small script for colour dots, pop-ups and the feedback form
- `assets/img/` – images (WebP), `assets/fonts/` – self-hosted fonts
- `robots.txt`, `sitemap.xml`, `llms.txt` – for search engines and AI assistants
- `404.html` – page shown for broken links
- `CNAME`, `.nojekyll` – GitHub Pages settings

## Making changes
- Prices and text: edit `index.html` and search for the text you want to change.
- Photos: replace a file in `assets/img/` with a new one of the same name (WebP, roughly the same shape).
