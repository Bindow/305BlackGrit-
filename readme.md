# 305BlackGrit Technologies website

Plain HTML, CSS and JavaScript. No build tools, no paid services, no backend.

## Folder structure
- `index.html`: Home, About, Why We Build, What We Do, Services, Products, Projects, Synthetic Intelligence (SI), Future Vision, Our Journey, Community Growth, Innovations, Contact (one page)
- `products/ubuntulearn.html`, `products/rank2destination.html`: product pages
- `css/styles.css`: all styling. Brand colours are variables in `:root` at the top.
- `js/main.js`: mobile menu, service preselect, mailto contact form, scroll reveal, nav highlight. `CONTACT_EMAIL` is set at the top.
- `assets/favicon.svg`, `assets/logo.svg`: logo mark (replace `logo.svg` to change the footer logo)

## Publish (no build command)
1. Unzip, then upload everything in this folder to the GitHub repository (or drag the folder onto Netlify's manual deploy page).
2. In Netlify: build command empty, publish directory `/`. Deploy.

## Status labels
- All six services say **Available**.
- UbuntuLearn and Rank2Destination say **In development** (home page and product pages). Neither has launched.

## Contact form
The form uses `mailto:` to blackgrid305twch@gmail.com. It opens the visitor's email app and does not send anything from the website.

## Things to complete later
- Add the LinkedIn link in the footer (`index.html` and both product pages) once the URL exists.
- Community Growth cards are placeholders. Replace the dashes with verified figures only when confirmed.
- Our Journey lists milestones without dates. Add dates only once confirmed.
- Add product screenshots to `assets/` when ready.

## December 2026 upgrade summary (final)
Main menu now includes Why We Build, Synthetic Intelligence (SI), Future Vision and Our Journey; it collapses into the mobile menu at 1320px and below. SI solutions is Available as exploration, consulting and integration services, not a proprietary SI product.
Shared stylesheet and script (previously inline on each page), new sections (Why We Build, Future Vision, Our Journey, Community Growth), all services marked Available, new SI definition and principles, full footer with Facebook link, scroll animations (disabled for reduced-motion users), mobile hardening.
