# Spice Trail restaurant website

Responsive, static multi-page website prototype for Spice Trail. Open `index.html` in a browser or publish this folder to GitHub Pages, Netlify or Vercel.

## Pages

- Home (`index.html`)
- Full Menu (`menu.html`)
- Special Offers (`offers.html`)
- Branches (`branches.html`)
- Reviews (`reviews.html`)
- About Us (`about.html`)
- Contact / Order (`contact.html`)

## Before publishing

The menu page contains all 23 categories and 132 dishes transcribed from the supplied menu brief, with the supplied listed prices. Edit categories and dishes in `js/menu-data.js`; page sections and shared navigation/footer are commented in `js/script.js`, and layout sections are labeled in `css/style.css`. The supplied Spice Trail logo is in `assets/logo/spice-trail-logo.png`.

The Home page uses `assets/videos/spice-trail-home.mp4` as a muted autoplaying loop at 0.5× speed, with a small sound toggle. Replace that file to update the hero video. User-provided restaurant and dish photos are stored in `assets/images/menu/`; the Home page color palette follows the supplied black, red and white brand images. The header has one clear `Order Now` action; contact details are in the footer and Branches page.

Menu categories with supplied matching posters use a cropped, color-adjusted category photo above the item list. Categories without a matching photo show a branded placeholder. Prices and supplied descriptions appear on each dish card; update category data in `js/menu-data.js` and category photo mappings in `js/script.js`.

Google Maps review cards and profile photos supplied by the restaurant are maintained in `js/reviews-data.js`. The Home page shows a small review preview; the Reviews page shows the full set. Review text expands on demand.

The shared stylesheet keeps review cards the same height, and the shared script adds a Back to top button to every page.

This prototype deliberately does not invent business facts. Confirm menu names, prices, descriptions, branch addresses, phones, hours, delivery links, current offers and terms, real reviews and story with the restaurant before publication. Confirm rights for all photos and replace the remote Unsplash demonstration images with approved restaurant photography. Add the confirmed WhatsApp number in `js/script.js` where `const phone=''` is declared (international digits only, no `+`). Add official branch-specific Uber Eats and PickMe Food URLs.

The Branches and Contact pages now include the phone numbers and direct map links supplied for Wattala and Dalugama. Exact street addresses and opening hours were not included. The site has no backend, online checkout, database or live booking system.

## Features

- Shared responsive navigation and footer
- Mobile navigation toggle
- Menu category filtering and search
- Click-to-call branch phone links
- Direct branch map links
- SEO titles, descriptions and semantic HTML
