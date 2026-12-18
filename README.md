# Screen-Wise

Website for *Screen-Wise*, an open access journal for videographic criticism (School of Communication, University of Stirling).

Live at https://screen-wise.co.uk (GitHub Pages, deployed from `main`, root folder).

Plain HTML, CSS and JavaScript, no build step:
- `index.html`: home page, a grid of works with filters
- `work.html`: one page per work (`work.html?id=…`)
- `people.html`, `students.html`, `issues.html`, `events.html`, `about.html`
- `app.js`: shared header and footer, and builds the pages from `data/`
- `site.css`: shared styles
- `data/works.json`, `data/people.json`: the content, edited through Pages CMS
- `thumbs/`: work thumbnails. `images/`: portraits and other images
- `archive/`: the first version of the site, kept but not linked (noindex)
- `mockup/`: redirects from the old mock-up addresses
- `CNAME`: the custom domain. Don't delete it.

The pages fetch their content, so view them through a web server
(e.g. `python3 -m http.server`), not by opening the files directly.

## Editing content (Pages CMS)

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open `cpmmckeown/screen-wise` and choose **Works** or **People**.
3. Add, edit or drag to reorder works. The list runs oldest first: the site shows
   it in reverse, so the **last** work in the list is the home page feature and
   new works appear at the top of the site.
4. **Save** commits straight to `main`; the site updates about a minute later.

A maker's name on a work links to the full profile with exactly the same name.
To add a new type of work or student level, edit the dropdown lists under
**Configuration** in Pages CMS.

The forms are defined in `.pages.yml`. In text fields, put film titles in
*asterisks* to make them italic.
