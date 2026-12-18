# Screen-Wise

Website for *Screen-Wise*, an open access journal for videographic criticism (School of Communication, University of Stirling).

Live at https://screen-wise.co.uk (GitHub Pages, deployed from `main`, root folder).

Plain HTML and CSS, no build step:
- `index.html`: home, about, directory, events, issues
- `people.html`: research-practitioners and their screen works
- `students.html`: Screen-Wise-Students
- `style.css`: shared styles
- `images/`: page images
- `CNAME`: the custom domain. Don't delete it.

## Mock-up and content editing (trial)

`mockup/` is the proposed redesign (not linked from the live site). Its works
come from `mockup/data/works.json`, which is edited through Pages CMS:

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open `cpmmckeown/screen-wise` and choose **Works**.
3. Add, edit or drag to reorder works. The list runs oldest first: the site shows
   it in reverse, so the **last** work in the list is the home page feature and
   new works appear at the top of the site.
4. **Save** commits straight to `main`; the site updates about a minute later.

**People** works the same way (`mockup/data/people.json`). A maker's name on a work
links to the full profile with exactly the same name. To add a new type of work
or student level, edit the dropdown lists under **Configuration** in Pages CMS.

The forms are defined in `.pages.yml`. In text fields, put film titles in
*asterisks* to make them italic.
