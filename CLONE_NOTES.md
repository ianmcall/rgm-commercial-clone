# RGM Commercial Clone - Notes

## GitHub Pages URL
https://ianmcall.github.io/rgm-commercial-clone/

## Pages Included
- `index.html` — Home page (hero slideshow, intro, testimonials, contact form, footer)
- `services.html` — Services page (two service cards + banner image)
- `about.html` — Our Team page (Robert G. Messmer bio, photo, contact, panorama)
- `search-all-properties.html` — Listings page (embedded iframe from Wix file host)
- `client-portal.html` — Tenant Portal page (AppFolio integration links)
- `brokerage-services.html` — Brokerage Services sub-page (created in this session)
- `asset-property-management.html` — Asset & Property Management sub-page (created in this session)

## What Was Fixed / Added in This Session
1. Created `brokerage-services.html` sub-page with full text content matching the original
2. Created `asset-property-management.html` sub-page with three-section layout matching the original
3. Fixed `services.html` "Learn More" buttons to link to the correct sub-pages (was linking to "#")
4. Fixed `client-portal.html` portal links to use AppFolio tenant portal URLs (tportal) instead of owner portal (oportal)
5. Added third hero slide to `index.html` (original has 3 slides)
6. Added services page banner image between heading and service cards
7. Added CSS for sub-page layouts (`.subpage-content`, `.subpage-banner`, `.apm-images`, `.services-list`, `.services-page-banner`)
8. Set up GitHub repo `ianmcall/rgm-commercial-clone` and enabled GitHub Pages

## Known Remaining Differences
- **Listings iframe**: The embedded iframe points to a Wix-hosted file (`www-rgmcommercial-com.filesusr.com`) which may be restricted by CORS or referrer policy when served from a different domain. The original site's iframe may not load property listings on the clone.
- **Third slide text**: The third hero slide text ("Commercial Real Estate") is inferred - the exact label from the original could not be confirmed via web fetch.
- **Services page bottom image**: The original may or may not have the full-width bottom image (`services-full-img`); web fetch was inconclusive. The clone retains it.
- **Contact form**: The clone's contact form is static HTML with no backend. The original uses Wix's form submission system. The "Send" button will not actually submit.
- **Wix-hosted images**: Some images are loaded directly from `static.wixstatic.com`. If Wix adds hotlink protection these may stop loading.
- **Mobile nav**: The mobile hamburger menu is not implemented (original Wix site has a mobile menu). On small screens the nav is hidden.
- **Fonts**: Google Fonts dependency - requires internet connection to load Open Sans.
