Dreams by DV8 Hotel - website concept
Designed and built by Precious Triumph, PT Digital Studio

WHAT THIS IS
A one-page design concept for dreamsbydv8hotel.com. It is not the hotel's live
website: the black strip at the top says so, and the page carries a "noindex"
tag so search engines skip it. The booking flow is a front-end demo. Nothing is
sent anywhere and no payment is taken.

FILES
index.html        The page
css/styles.css    All styles, mobile first (breakpoints at 620, 860 and 960px)
js/main.js        All behaviour, vanilla JS, no libraries
fonts/            Cormorant Garamond 500 and Montserrat 400/500/600 (woff2)
img/              The hotel's photographs

TO PUT IT ONLINE
Upload the whole folder with cPanel File Manager, keeping the folder structure.
Open it over http(s), not by double-clicking index.html, so the fonts preload
correctly. No build step and no server-side code are needed.

THINGS TO KNOW
- Room rates and photos come from dreamsbydv8hotel.com. King City View has no
  published rate, so it shows "Rate on request".
- The photos in img/ are reduced-size copies. When the page is online it swaps
  in the hotel's sharper originals from their own site (the data-hi attributes
  in index.html and the "hi" values in js/main.js). For a standalone copy,
  replace the files in img/ with the originals and delete those attributes.
- The header shows a text wordmark until the hotel's logo loads from their site.
- The rooftop status and the Day/Night hero both read the Lagos clock.
- To change rooms or rates, edit the ROOMS list at the top of js/main.js.
