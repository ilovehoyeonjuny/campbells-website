# Campbell's Compounding Pharmacy website

This is the website at https://campbells-compounding.netlify.app. Netlify publishes whatever is on the `main` branch, usually within a minute.

## How to make a change

1. Start from the newest `main`.
2. Make a new branch. Never commit straight to `main`, because that skips the preview.
3. Edit the files in `site/`.
4. Look at the changed pages at phone width and desktop width, and click the links you touched. Also look once with the browser's text size set to Very large: people who need big text use this site, and nothing may slide off the side.
5. Open a pull request into `main`. Say in plain words what changed and on which pages. Netlify adds a preview link to it, which only opens for people on Kevin's Netlify account.
6. Show the person you're working with how the changed pages look. When they say it looks good, merge the pull request. That puts it live, so never merge something they haven't seen.
7. Check the live site a minute or two later. If something broke, undo it by reverting that pull request.

## Where things are

- `site/*.html`: one file per page. There is no build step, so what is in the file is what people see.
- `site/site.css`: all the styles. Reuse the colors and classes already there.
- `site/site.js`: opening-hours message, medicine search and menus.
- `site/sugar-land.html` and `site/kirby.html`: one page per pharmacy. If an address, phone, fax or hours change, change them here, on the home and contact pages, in every footer, and in the `application/ld+json` block on those four pages.
- `site/robots.txt` and `site/sitemap.xml`: for Google. They use the real web address, so they start to matter on launch day.
- `site/_redirects`: old web addresses and where they go now. Keep every line.
- `DESIGN.md`: colors, fonts and rules for the look. Read it before changing how anything looks.

The header, menu and footer are repeated in every page. If you change one, change it in all of them, including `404.html` and `thanks.html`. If you add a page, link to it from the menu and add it to `sitemap.xml`.

## Rules for this site

- This is a real pharmacy. Don't make up facts, prices, reviews, hours, staff or medicines. If you aren't sure, ask in the pull request.
- Don't promise cures, "no side effects", free shipping or insurance coverage.
- Keep the line saying compounded medicines are not FDA-approved on every page that has it.
- Don't add a form that asks patients for health or personal information. Refills are by phone.
- Don't change the doctor signup form's name (`new-prescriber`), its field names or its hidden fields, or the form will stop working.
- `privacy.html` is a placeholder until the pharmacy sends its own notice. Don't write one.
- Don't say which insurance plans they take, or that they offer automatic refills, until the pharmacy confirms it.
- `404.html` and `thanks.html` keep their `noindex` line after launch.
- Leave the `noindex` line and the "Website preview" line in the footer until Kevin says the site is launching.
- This project is public. Never put passwords, keys, patient information or private notes in it.
