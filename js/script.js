const navItems = [
  ["Home", "index.html"],
  ["Full Menu", "menu.html"],
  ["Special Offers", "offers.html"],
  ["Branches", "branches.html"],
  ["Reviews", "reviews.html"],
  ["About Us", "about.html"],
];
const page = document.body.dataset.page || "home";
const nav = navItems
  .map(
    ([n, u]) =>
      `<a href="${u}" ${location.pathname.endsWith(u) ? 'aria-current="page"' : ""}>${n}</a>`,
  )
  .join("");
document.querySelector("#header").innerHTML =
  `<header class="site-header"><div class="wrap nav"><a class="brand" href="index.html"><img class="brand-logo" src="assets/logo/spice-trail-logo.png" alt=""><span class="brand-name"><strong>Spice Trail</strong><small>Restaurant</small></span></a><button class="nav-toggle" aria-expanded="false" aria-label="Toggle navigation">☰</button><nav class="nav-links" aria-label="Main navigation">${nav}<a class="btn small order-button" href="contact.html">Order Now <span aria-hidden="true">↗</span><span class="santa-hat" aria-hidden="true"></span></a></nav></div></header>`;
document.querySelector("#footer").innerHTML =
  `<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div class="footer-brand"><a class="brand" href="index.html"><img class="brand-logo footer-logo" src="assets/logo/spice-trail-logo.png" alt=""><span class="brand-name"><strong>Spice Trail</strong><small>Restaurant</small></span></a><a class="footer-contact-link" href="contact.html">Contact us</a><nav class="footer-socials" aria-label="Contact options"><a href="https://m.me/Spicetrailrestaurant" target="_blank" rel="noopener" aria-label="Message Spice Trail on Messenger" title="Messenger"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.91 1.45 5.5 3.72 7.19V22l3.4-1.87c.91.25 1.88.38 2.88.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1 12.45-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8Z"/></svg></a></nav></div><div><h3>Explore</h3><p><a href="menu.html">Full Menu</a><br><a href="offers.html">Special Offers</a><br><a href="about.html">Our Story</a><br><a href="reviews.html">Reviews</a></p></div><div><h3>Find us</h3><p><a href="branches.html">Dalugama</a><br><a href="branches.html">Wattala</a></p></div></div><div class="footer-bottom"><span>© <span data-year></span> Spice Trail. All Rights Reserved.</span><span>Developed by <strong>Nimesh Dilshan</strong></span></div></div></footer>`;
// BACK TO TOP: Show after scrolling; activate by keyboard or click to return to page start.
const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.title = "Back to top";
backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
document.body.append(backToTop);
const updateBackToTop = () =>
  backToTop.classList.toggle("is-visible", window.scrollY > 420);
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener("click", () =>
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  }),
);
const snowToggle = document.createElement("button");
snowToggle.className = "snow-toggle";
snowToggle.type = "button";
snowToggle.textContent = "❄ Snowfall";
document.body.append(snowToggle);
const snowLayer = document.createElement("div");
snowLayer.className = "snow-layer";
snowLayer.setAttribute("aria-hidden", "true");
for (let i = 0; i < 36; i += 1) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
  flake.style.setProperty("--snow-size", `${4 + Math.random() * 6}px`);
  flake.style.setProperty("--snow-duration", `${8 + Math.random() * 10}s`);
  flake.style.setProperty("--snow-delay", `${-Math.random() * 18}s`);
  snowLayer.append(flake);
}
document.body.append(snowLayer);
const snowfallStorageKey = "spice-trail-snowfall";
const snowfallEnabled = localStorage.getItem(snowfallStorageKey) === "true";
document.body.classList.toggle("snowing", snowfallEnabled);
snowToggle.setAttribute("aria-pressed", String(snowfallEnabled));
snowToggle.setAttribute(
  "aria-label",
  snowfallEnabled ? "Turn snowfall off" : "Turn snowfall on",
);
snowToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("snowing");
  localStorage.setItem(snowfallStorageKey, String(enabled));
  snowToggle.setAttribute("aria-pressed", String(enabled));
  snowToggle.setAttribute(
    "aria-label",
    enabled ? "Turn snowfall off" : "Turn snowfall on",
  );
});
const themeStorageKey = "spice-trail-theme";
const savedTheme = localStorage.getItem(themeStorageKey);
let activeTheme = savedTheme === "dark" ? "dark" : "light";
const themeToggle = document.createElement("button");
themeToggle.className = "theme-toggle";
themeToggle.type = "button";
document.body.append(themeToggle);
const applyTheme = () => {
  document.documentElement.dataset.theme = activeTheme;
  const nextTheme = activeTheme === "dark" ? "light" : "dark";
  const nextThemeName = nextTheme === "dark" ? "Dark" : "Light";
  themeToggle.innerHTML =
    nextTheme === "dark"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${nextThemeName.toLowerCase()} theme`,
  );
  themeToggle.setAttribute("aria-pressed", String(activeTheme === "dark"));
  themeToggle.title = `Switch to ${nextThemeName.toLowerCase()} theme`;
};
applyTheme();
themeToggle.addEventListener("click", () => {
  activeTheme = activeTheme === "dark" ? "light" : "dark";
  localStorage.setItem(themeStorageKey, activeTheme);
  applyTheme();
});
// LOCAL BRAND PHOTOS: Replace these paths when restaurant photos are updated.
const pics = {
  friedRice: "assets/images/menu/friedRice.png",
  kankung: "assets/images/menu/kankungchicken.jpg",
  prawns: "assets/images/menu/prawns.jpg",
  wholeFish: "assets/images/menu/wholefish.jpg",
  front: "assets/images/menu/front.jpg",
  inside: "assets/images/menu/inside.jpg",
  inside2: "assets/images/menu/inside2.jpg",
  meal: "assets/images/menu/inside.jpg",
};
const img = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy">`;
const cta = (title, desc, button = "Explore the menu", href = "menu.html") =>
  `<div class="cta-band"><div><h2>${title}</h2><p>${desc}</p></div><a class="btn" href="${href}">${button} →</a></div>`;
const card = (src, title, desc, meta = "Details to be confirmed") =>
  `<article class="card">${img(src, title)}<div class="card-body"><h3>${title}</h3><p>${desc}</p><span class="meta">${meta}</span></div></article>`;
// HOME PAGE SECTIONS: Hero, dining choices, popular menu preview, offers, branches/reviews, final contact CTA.
// HOME PAGE SECTIONS: Cinematic video hero, dining choices, featured dishes, branch contacts, and offers.
const home = `<!-- HOME HERO: autoplay muted video, contrast overlay, welcome copy and main actions. -->
<section class="video-hero"><video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="assets/images/menu/front.jpg" aria-label="Spice Trail restaurant video"><source src="assets/videos/spice-trail-home.mp4" type="video/mp4">Your browser does not support background video.</video><div class="video-shade"></div><div class="hero-content wrap"><span class="hero-kicker"><i></i> Chinese & Indian Cuisine</span><h1>Big flavour.<br><em>Good times.</em></h1><p>Come in for a taste of Spice Trail. Dine with us, order for pickup, or enjoy your favourites at home.</p><div class="actions"><a class="btn hot-btn" href="menu.html">Explore the menu <span>↗</span></a><a class="btn ghost-btn" href="branches.html">Find a branch</a></div><div class="hero-branch-links"><a href="tel:+94777392392"><small>Wattala</small><strong>0777 392 392</strong></a><a href="tel:+94773000313"><small>Dalugama</small><strong>077 300 0313</strong></a></div></div><button class="video-sound" type="button" aria-label="Turn video sound on" aria-pressed="false">Sound off <span>◖</span></button><a class="scroll-cue" href="#flavours">Scroll to explore <span>↓</span></a></section>
<!-- HOME DINING OPTIONS: The customer can visit, collect, or check delivery availability. -->
<section class="section home-options"><div class="wrap options-inner"><div><span class="eyebrow">Your table is waiting</span><h2>Visit, pick up<br>or order in.</h2></div><div class="option-grid"><div class="option"><span class="icon">⌂</span><h3>Dine in</h3><p>Join us at our Wattala or Dalugama branch.</p></div><div class="option"><span class="icon">↗</span><h3>Pickup</h3><p>Order and pickup are available.</p></div><div class="option"><span class="icon">◉</span><h3>Delivery</h3><p>Find Spice Trail on Uber Eats and PickMe Food.</p></div></div></div></section>
<!-- HOME FEATURED DISHES: Update dish names and listed prices in this block when the menu changes. -->
<section class="section featured-section" id="flavours"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Made for the moment</span><h2>Find your new favourite.</h2><p class="sub">A few flavours to get you started. Explore the full menu for more.</p></div><a class="btn outline" href="menu.html">View full menu →</a></div><div class="grid-3">${card(pics.kankung, "Kankung Chicken", "A Spice Trail chicken dish from the menu.", "LKR 2,197.00")}${card(pics.prawns, "Crispy Prawns", "Golden, crunchy prawns made for sharing.", "LKR 2,210.00")}${card(pics.wholeFish, "Whole Fish in Hot Garlic Sauce", "A show-stopping centrepiece with a spicy kick.", "LKR 3,295.00")}</div><a class="fried-rice-feature" href="menu.html"><img src="${pics.friedRice}" alt="Spice Trail Special Mixed Fried Rice"><span>Try our Special Mixed Fried Rice <b>See the menu ↗</b></span></a></div></section>
<!-- HOME REVIEWS: A small sample of the Google reviews also available on reviews.html. -->
<section class="section home-reviews"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Guest voices</span><h2>Real words. Real visits.</h2><p class="sub">A selection of guest reviews from Google Maps.</p></div><a class="btn outline" href="reviews.html">Read all reviews →</a></div><div class="reviews-grid home-review-grid" id="home-review-grid"></div></div></section>
<!-- HOME BRANCHES: Keep the visible phone numbers and map links in sync with the Branches page. -->
<section class="section home-branches"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Two ways to find us</span><h2>Pick your Spice Trail.</h2></div><a class="btn outline" href="branches.html">Branch details →</a></div><div class="grid-2"><article class="branch-card"><h3>Wattala</h3><p><a href="tel:+94777392392">0777 392 392</a></p><a class="text-link" href="https://maps.app.goo.gl/FYXxNjF9h2FERA8k9" target="_blank" rel="noopener">Get directions ↗</a></article><article class="branch-card"><h3>Dalugama</h3><p><a href="tel:+94773000313">077 300 0313</a></p><a class="text-link" href="https://maps.app.goo.gl/sx6GCqC14pnMj5Z8" target="_blank" rel="noopener">Get directions ↗</a></article></div></div></section>
<!-- HOME SPECIAL OFFERS: Only show offers once current prices, dates and terms are confirmed. -->
<section class="section home-offers"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Good things, coming up</span><h2>Special offers</h2><p class="sub">Check in with us for current restaurant offers.</p></div><a class="btn outline" href="offers.html">View offers →</a></div><div class="offer-strip"><span>Hungry for a deal?</span><a href="offers.html">See what’s on <b>↗</b></a></div></div></section>`;
// MENU PAGE: The category tabs and item cards are rendered from js/menu-data.js. Edit that file to maintain menu content.
const menu = `<section class="page-hero"><div class="wrap"><span class="eyebrow">Something for the table</span><h1>The full menu</h1><p>Explore the dishes and prices provided for Spice Trail. Please confirm current prices, availability and descriptions with your preferred branch.</p></div></section><section class="section"><div class="wrap"><!-- MENU CONTROLS: Scrollable category tabs and real-time search. --><div class="menu-controls"><div class="filter-row menu-tabs" id="menu-tabs" role="tablist" aria-label="Menu categories"></div><label class="search-label"><span class="sr-only">Search menu items</span><input class="search" id="menu-search" type="search" placeholder="Search dishes or descriptions…" aria-label="Search menu items"></label></div><p class="menu-count" id="menu-count" aria-live="polite"></p><!-- MENU ITEMS: Cards are generated from the separate menu data file. --><div class="grid-3" id="menu-items"></div><p class="notice">Prices shown are those in the supplied menu brief. Confirm current prices, ingredients, allergens and availability directly with Spice Trail.</p></div></section>`;
// OFFERS PAGE SECTIONS: Restaurant-confirmed offers and redemption notes.
const offers = `<section class="page-hero"><div class="wrap"><span class="eyebrow">A little extra</span><h1>Special offers</h1><p>Find restaurant-confirmed offers for your next visit or order.</p></div></section><section class="section"><div class="wrap"><div class="muted-box">There are no confirmed current offers to display. We will list each offer here with its price, dates, participating branch, service options and terms once confirmed.</div><div class="section-head" style="margin-top:40px"><div><h2>Before you order</h2><p class="sub">Offer availability can vary by branch and service. Check the terms and expiry date with Spice Trail.</p></div></div><div class="grid-3"><div class="option"><h3>Participating branch</h3><p>Dalugama, Wattala, or both will be stated per offer.</p></div><div class="option"><h3>How to redeem</h3><p>Dine-in, takeaway or delivery eligibility will be stated.</p></div><div class="option"><h3>Need help?</h3><p>Contact the team to confirm offer details.</p></div></div><div style="margin-top:40px">${cta("Ask about an offer", "Our team can help you check current availability.", "Contact us", "contact.html")}</div></div></section>`;
// BRANCHES PAGE SECTIONS: Edit each branch card independently after details are confirmed.
// BRANCHES PAGE: Each branch has its own direct map view, phone contact, and delivery options.
const branches = `<section class="page-hero"><div class="wrap"><span class="eyebrow">Come say hello</span><h1>Find your branch</h1><p>See both Spice Trail locations on the map, call ahead, or choose an online ordering option.</p></div></section><section class="section"><div class="wrap branch-grid"><article class="branch-card branch-detail"><span class="eyebrow">Branch 01</span><h3>Dalugama</h3><p class="branch-address">No. 32/B, Kandy Road, Dalugama, Kelaniya 11600</p><p>Call us: <a href="tel:+94773000313"><strong>077 300 0313</strong></a></p><div class="branch-map"><iframe src="https://www.google.com/maps?q=Spice+Trail+Restaurant,+No.+32%2FB,+Kandy+Road,+Dalugama,+Sri+Lanka&output=embed" title="Map showing Spice Trail Dalugama" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><div class="actions"><a class="btn small" href="tel:+94773000313">Call Dalugama</a><a class="btn small light" href="https://maps.app.goo.gl/sx6GCqC14pnMj5Z8" target="_blank" rel="noopener">Open in Maps ↗</a></div><div class="actions order-links"><a class="btn small" href="https://www.ubereats.com/lk/store/spice-trail-dalugama/KOw2p6E7SkONm3kDUZ1wHQ" target="_blank" rel="noopener">Order on Uber Eats ↗</a><a class="btn small light" href="https://pickme.lk/services/food/" target="_blank" rel="noopener">PickMe Food ↗</a></div></article><article class="branch-card branch-detail"><span class="eyebrow">Branch 02</span><h3>Wattala</h3><p class="branch-address">527A Negombo Road, Wattala 11300</p><p>Call us: <a href="tel:+94777392392"><strong>0777 392 392</strong></a></p><div class="branch-map"><iframe src="https://www.google.com/maps?q=Spice+Trail+Restaurant,+527A+Negombo+Road,+Wattala,+Sri+Lanka&output=embed" title="Map showing Spice Trail Wattala" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><div class="actions"><a class="btn small" href="tel:+94777392392">Call Wattala</a><a class="btn small light" href="https://maps.app.goo.gl/FYXxNjF9h2FERA8k9" target="_blank" rel="noopener">Open in Maps ↗</a></div><div class="actions order-links"><a class="btn small" href="https://www.ubereats.com/lk/store/spice-trail-wattala/VGb4nhQOUui0y_QGRahNpw" target="_blank" rel="noopener">Order on Uber Eats ↗</a><a class="btn small light" href="https://pickme.lk/services/food/" target="_blank" rel="noopener">PickMe Food ↗</a></div></article></div><div class="wrap" style="margin-top:20px"><p class="notice">PickMe Food opens the service page; search for Spice Trail in the PickMe app to check branch availability.</p></div></section>`;
// REVIEWS PAGE SECTION: Add only verified customer reviews and authorized source links.
// REVIEWS PAGE: Displays approved Google reviews and lets visitors submit a site review.
const reviews = `<section class="page-hero"><div class="wrap"><span class="eyebrow">Guest reviews</span><h1>Words from our guests.</h1><p>Read experiences from our guests or share feedback about your own visit.</p></div></section><section class="section reviews-page"><div class="wrap"><div class="review-layout"><div class="review-list-panel"><div class="reviews-intro"><span class="google-g">G</span><p>Guest experiences, in their own words.</p></div><div class="reviews-grid" id="reviews-grid"></div></div><aside class="review-form-panel"><span class="eyebrow">Share your experience</span><h2>Leave a review</h2><p class="sub">Tell us about your visit to Spice Trail.</p><form class="form review-form" id="review-form"><label>Your name<input name="name" required maxlength="60" autocomplete="name" placeholder="Your name"></label><label>Branch<select name="branch" required><option value="">Choose a branch</option><option>Dalugama</option><option>Wattala</option></select></label><fieldset class="star-field"><legend>Overall rating</legend><div class="star-rating"><input type="radio" id="star-5" name="rating" value="5" required><label for="star-5" title="5 stars">★</label><input type="radio" id="star-4" name="rating" value="4"><label for="star-4" title="4 stars">★</label><input type="radio" id="star-3" name="rating" value="3"><label for="star-3" title="3 stars">★</label><input type="radio" id="star-2" name="rating" value="2"><label for="star-2" title="2 stars">★</label><input type="radio" id="star-1" name="rating" value="1"><label for="star-1" title="1 star">★</label></div></fieldset><label>Your review<textarea name="review" required maxlength="800" placeholder="Tell us what you enjoyed or how we can improve"></textarea></label><button class="btn" type="submit">Submit review</button><p class="notice" id="review-status" aria-live="polite"></p></form></aside></div></div></section>`;
// ABOUT PAGE SECTIONS: Intro, approved story copy, and restaurant image.
const about = `<section class="page-hero"><div class="wrap"><span class="eyebrow">About Spice Trail</span><h1>Good meals bring people together.</h1><p>Spice Trail welcomes guests at its Dalugama and Wattala locations, with dine-in, takeaway and delivery options to check with each branch.</p></div></section><section class="section"><div class="wrap grid-2"><div>${img(pics.meal, "A freshly served meal at a restaurant")} </div><div><span class="eyebrow">Our story</span><h2>Made for your everyday moments</h2><p class="sub">We are preparing the restaurant's story, history and team details for this section. Share the approved copy and photos to make it personal to Spice Trail.</p><div class="muted-box">Business history, signature dishes, sourcing claims and awards will only be added when confirmed by the restaurant.</div></div></div></section>`;
// CONTACT PAGE SECTIONS: Inquiry form and branch/order contact details.
// CONTACT / ORDER PAGE: The form prepares order details, copies them, and opens the restaurant's Messenger conversation.
const contact = `<section class="page-hero"><div class="wrap"><span class="eyebrow">Contact & order</span><h1>Order with Spice Trail</h1><p>Send your order details through Messenger, or choose a delivery partner from your branch page.</p></div></section><section class="section"><div class="wrap order-layout"><div class="order-form-panel"><span class="eyebrow">Messenger order form</span><h2>What would you like?</h2><p class="sub">Fill this in and we’ll prepare your message for Spice Trail on Messenger.</p><form class="form" id="messenger-order-form"><div class="form-row"><label>Your name<input name="name" required autocomplete="name"></label><label>Phone number<input name="phone" type="tel" required autocomplete="tel"></label></div><div class="form-row"><label>Branch<select name="branch" required><option value="">Choose a branch</option><option>Dalugama</option><option>Wattala</option></select></label><label>Order type<select name="orderType" required><option value="">Choose one</option><option>Dine in inquiry</option><option>Pickup</option><option>Delivery</option></select></label></div><div class="order-builder"><div class="order-lines" id="order-lines"></div><button class="btn outline small add-order-item" id="add-order-item" type="button">+ Add another dish</button><div class="order-total-row"><span>Estimated item total</span><strong id="order-grand-total">LKR 0.00</strong></div><input type="hidden" name="estimatedTotal" id="estimated-total-value" value="0.00"><label class="order-summary-label">Order summary<textarea name="items" id="order-items-summary" required readonly placeholder="Choose a dish to start your order"></textarea></label><p class="notice">Item total only; delivery or service fees, if any, are confirmed by the branch or delivery app.</p></div><label>Extra notes<textarea name="notes" placeholder="Spice level, special instructions, or questions"></textarea></label><button class="btn" type="submit">Prepare order for Messenger ↗</button></form><div class="messenger-result" id="messenger-result" hidden><p class="result-title">Your order message is ready</p><textarea id="prepared-order" readonly aria-label="Prepared order message"></textarea><div class="actions"><button class="btn small" id="copy-order" type="button">Copy message</button><a class="btn small light" href="https://m.me/Spicetrailrestaurant" target="_blank" rel="noopener">Open Messenger ↗</a></div><p class="notice" id="copy-status">Paste the copied message into the Messenger conversation to send your order.</p></div></div><aside class="order-contact"><div class="branch-card"><span class="eyebrow">Message us directly</span><h3>Spice Trail Restaurant</h3><p>We’re on Messenger for inquiries and order requests.</p><a class="btn" href="https://m.me/Spicetrailrestaurant" target="_blank" rel="noopener">Open Messenger ↗</a></div><div class="muted-box"><strong>Prefer delivery apps?</strong><br>Open the Branches page for Dalugama and Wattala Uber Eats links and PickMe Food.</div><a class="btn outline" href="branches.html">View both branches →</a></aside></div></section>`;
const pages = { home, menu, offers, branches, reviews, about, contact };
document.querySelector("#content").innerHTML = pages[page] || home;
document.querySelector("[data-year]").textContent = new Date().getFullYear();
const toggle = document.querySelector(".nav-toggle"),
  links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const opened = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", opened);
});
// HERO VIDEO CONTROL: Autoplay begins muted; visitors can turn the soundtrack on.
const heroVideo = document.querySelector(".hero-video"),
  soundToggle = document.querySelector(".video-sound");
if (heroVideo) heroVideo.playbackRate = 0.5;
soundToggle?.addEventListener("click", () => {
  heroVideo.muted = !heroVideo.muted;
  soundToggle.setAttribute("aria-pressed", String(!heroVideo.muted));
  soundToggle.setAttribute(
    "aria-label",
    heroVideo.muted ? "Turn video sound on" : "Mute video",
  );
  soundToggle.innerHTML = heroVideo.muted
    ? "Sound off <span>◖</span>"
    : "Sound on <span>◖</span>";
});
// MENU CATEGORY PHOTOS: Use only matching supplied category photos. object-position focuses on the plated food rather than poster text.
const menuCategoryPhotos = {
  Noodles: ["noodles-menu.jpg", "50% 68%"],
  Soup: ["soup-menu.jpg", "50% 84%"],
  "Indian Soup": ["indian-soup-menu.jpg", "50% 72%"],
  Appetizers: ["appetizers-menu.jpg", "50% 70%"],
  Appetisers: ["appetisers-menu.jpg", "50% 72%"],
  Omelette: ["omelette-menu.jpg", "50% 74%"],
  Vegetarian: ["vegetable-curry-menu.jpg", "50% 72%"],
  "Vegetables Curry": ["vegetable-curry-menu.jpg", "50% 72%"],
  Salads: ["salads-menu.jpg", "50% 70%"],
  Crab: ["crab-menu.jpg", "50% 72%"],
  "Mutton curry": ["muttoncurry-menu.jpg", "50% 72%"],
  Beef: ["beef-menu.jpg", "50% 70%"],
  Rice: ["rice-menu.jpg", "50% 26%"],
  Prawns: ["prowns-menu.jpg", "50% 72%"],
  "Seafood Curry": ["prowns-menu.jpg", "50% 72%"],
  "Chicken Curry": ["chickencurry-menu.jpg", "50% 68%"],
  Fish: ["fish-menu.jpg", "50% 68%"],
  Biryani: ["biriyani-menu.jpg", "50% 24%"],
  "Whole Fish": ["wholefish-menu.jpg", "50% 74%"],
  Cuttlefish: ["cuttlefish-menu.jpg", "50% 66%"],
  Chicken: ["kankungchicken.jpg", "50% 72%"],
  Pork: ["pork-menu.jpg", "50% 68%"],
  "Bread Items": ["breaditem-menu.jpg", "50% 30%"],
};
// MENU INTERACTIONS: Category tabs, live text search, and price formatting.
const menuRoot = document.querySelector("#menu-items");
if (menuRoot && window.SPICE_TRAIL_MENU) {
  const categories = window.SPICE_TRAIL_MENU;
  let selected = "All Items";
  const tabs = document.querySelector("#menu-tabs");
  const labels = ["All Items", ...categories.map((c) => c.name)];
  tabs.innerHTML = labels
    .map(
      (label, i) =>
        `<button class="filter ${i === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-category-tab="${label}">${label}</button>`,
    )
    .join("");
  const searchInput = document.querySelector("#menu-search");
  const renderMenu = () => {
    const query = searchInput.value.trim().toLowerCase();
    let shown = 0;
    const matching = categories.filter(
      (c) => selected === "All Items" || c.name === selected,
    );
    menuRoot.innerHTML = matching
      .map((c) => {
        const items = c.items.filter((x) =>
          `${x.name} ${x.description}`.toLowerCase().includes(query),
        );
        if (!items.length) return "";
        shown += items.length;
        const photo = menuCategoryPhotos[c.name];
        const visual = photo
          ? `<div class="category-visual"><img src="assets/images/menu/${photo[0]}" alt="${c.name} dish photo" loading="lazy" style="object-position:${photo[1]}"><span class="photo-label">From the ${c.name} menu</span></div>`
          : `<div class="category-visual menu-photo-placeholder" role="img" aria-label="${c.name} photo coming soon"><span aria-hidden="true">✦</span><strong>${c.name}</strong><small>Photo coming soon</small></div>`;
        return `<section class="menu-category" aria-label="${c.name}"><div class="category-feature">${visual}<div class="category-heading"><span class="eyebrow">Spice Trail menu</span><h2>${c.name}</h2><p>${items.length} dishes to explore</p></div></div><div class="category-items">${items.map((x) => `<article class="dish-card"><div class="dish-copy"><h3>${x.name}</h3><p>${x.description || "Ask us about ingredients and availability."}</p></div><div class="dish-actions"><span class="price">LKR ${Number(x.price).toLocaleString("en-LK")}.00</span><a class="btn small dish-order" href="contact.html?item=${encodeURIComponent(x.name)}&price=${x.price}">Order this <span aria-hidden="true">↗</span></a></div></article>`).join("")}</div></section>`;
      })
      .join("");
    document.querySelector("#menu-count").textContent =
      `${shown} item${shown === 1 ? "" : "s"}${query ? ` matching “${searchInput.value.trim()}”` : ""}`;
    if (!shown)
      menuRoot.innerHTML =
        '<p class="muted-box">No menu items match your search. Try another word or category.</p>';
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-category-tab]");
    if (!b) return;
    selected = b.dataset.categoryTab;
    tabs.querySelectorAll("button").forEach((x) => {
      const active = x === b;
      x.classList.toggle("active", active);
      x.setAttribute("aria-selected", active);
    });
    renderMenu();
  });
  searchInput.addEventListener("input", renderMenu);
  renderMenu();
}

// REVIEW CARDS: Shared renderer keeps the Home preview and full Reviews page in the same style.
function buildReviewCard(r) {
  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  r = { ...r, name: escapeHtml(r.name), text: escapeHtml(r.text), profile: escapeHtml(r.profile || "") };
  const scoreTags = Object.entries(r.ratings || {})
    .map(
      ([label, score]) =>
        `<span class="rating-chip">${label} <b>${score}/5</b></span>`,
    )
    .join("");
  const details = [
    r.order && `Order: ${r.order}`,
    r.meal && `Meal: ${r.meal}`,
    r.price && `Price: ${r.price}`,
    r.recommended && `Recommended: ${r.recommended}`,
    r.parking,
    r.parkingOptions,
    r.noise && `Noise: ${r.noise}`,
    r.wait && `Wait: ${r.wait}`,
    r.vegetarian,
    r.reservation,
    ...(r.extra || []),
  ]
    .filter(Boolean)
    .map((x) => `<span>${x}</span>`)
    .join("");
  const initials = r.name
    .split(/\s+/)
    .map((x) => x[0])
    .slice(0, 2)
    .join("");
  const long = r.text.length > 230;
  const source = r.profile.startsWith("Guest") ? "Site review" : "Google review";
  return `<article class="review-card"><header class="review-head"><div class="review-avatar">${r.avatar ? `<img src="${r.avatar}" alt="${r.name} profile photo" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : ""}<span>${initials}</span></div><div class="review-person"><h3>${r.name}</h3><p>${r.profile || "Google Maps reviewer"}</p></div>${r.profile.startsWith("Guest") ? '<span aria-label="Verified guest">★</span>' : '<span class="google-g" aria-label="Google">G</span>'}</header><div class="review-source">${source} <span>·</span> ${r.age}</div><blockquote class="review-quote ${long ? "is-truncated" : ""}">“${r.text}”</blockquote>${long ? `<button class="review-more" type="button" aria-expanded="false">Read full review <span>＋</span></button>` : ""}${scoreTags ? `<div class="review-ratings">${scoreTags}</div>` : ""}${details ? `<div class="review-details">${details}</div>` : ""}</article>`;
}
function renderReviewCards(root, list) {
  if (!root || !window.SPICE_TRAIL_REVIEWS) return;
  root.innerHTML = list.map(buildReviewCard).join("");
  root.querySelectorAll(".review-more").forEach((button) =>
    button.addEventListener("click", () => {
      const quote = button.previousElementSibling;
      const expanded = quote.classList.toggle("is-expanded");
      quote.classList.toggle("is-truncated", !expanded);
      button.setAttribute("aria-expanded", String(expanded));
      button.innerHTML = expanded
        ? "Show less <span>−</span>"
        : "Read full review <span>＋</span>";
    }),
  );
}
renderReviewCards(
  document.querySelector("#reviews-grid"),
  window.SPICE_TRAIL_REVIEWS || [],
);
const reviewForm = document.querySelector("#review-form");
if (reviewForm) {
  const status = document.querySelector("#review-status");
  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(reviewForm);
    const name = String(formData.get("name") || "").trim();
    const branch = String(formData.get("branch") || "");
    const rating = Number(formData.get("rating"));
    const text = String(formData.get("review") || "").trim();
    if (!name || !branch || !rating || !text) return;
    const stored = JSON.parse(localStorage.getItem("spiceTrailSiteReviews") || "[]");
    stored.unshift({
      name,
      profile: `Guest · ${branch} branch`,
      age: "Just now",
      avatar: "",
      text,
      ratings: { Overall: rating },
    });
    localStorage.setItem("spiceTrailSiteReviews", JSON.stringify(stored));
    reviewForm.reset();
    status.textContent = "Thank you! Your review has been added.";
    renderReviewCards(
      document.querySelector("#reviews-grid"),
      [
        ...stored,
        ...(window.SPICE_TRAIL_REVIEWS || []),
      ],
    );
  });
  const storedReviews = JSON.parse(localStorage.getItem("spiceTrailSiteReviews") || "[]");
  if (storedReviews.length) {
    renderReviewCards(
      document.querySelector("#reviews-grid"),
      [...storedReviews, ...(window.SPICE_TRAIL_REVIEWS || [])],
    );
  }
}
const homeReviewRoot = document.querySelector("#home-review-grid");
if (homeReviewRoot && window.SPICE_TRAIL_REVIEWS) {
  const highlights = [
    "Pasandee Wickramasinghe",
    "Oshadhi Gunathilake",
    "Dayanidu Rathnayaka",
  ];
  renderReviewCards(
    homeReviewRoot,
    highlights
      .map((n) => window.SPICE_TRAIL_REVIEWS.find((r) => r.name === n))
      .filter(Boolean),
  );
}

// ORDER ITEM BUILDER: Pulls dish names and prices from the shared menu data and recalculates totals by quantity.
const orderQuery = new URLSearchParams(window.location.search);
const preselectedItem = orderQuery.get("item") || "";
const orderLines = document.querySelector("#order-lines");
const menuForOrder = window.SPICE_TRAIL_MENU || [];
const orderSummaryField = document.querySelector("#order-items-summary");
const grandTotalLabel = document.querySelector("#order-grand-total");
const estimatedTotalField = document.querySelector("#estimated-total-value");
const money = (amount) =>
  `LKR ${Number(amount).toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function recalculateOrder() {
  if (!orderLines) return;
  let total = 0;
  const summary = [];
  orderLines.querySelectorAll(".order-line").forEach((line) => {
    const select = line.querySelector(".order-dish-select");
    const quantityInput = line.querySelector(".order-quantity");
    const selectedOption = select.selectedOptions[0];
    const unitPrice = Number(selectedOption?.dataset.price || 0);
    const quantity = Math.max(1, Number.parseInt(quantityInput.value, 10) || 1);
    quantityInput.value = quantity;
    const lineTotal = unitPrice * quantity;
    line.querySelector(".unit-price-value").textContent = unitPrice
      ? money(unitPrice)
      : "Choose a dish";
    line.querySelector(".line-total-value").textContent = money(lineTotal);
    if (selectedOption?.dataset.name) {
      summary.push(
        `${selectedOption.dataset.name} × ${quantity} — ${money(unitPrice)} each = ${money(lineTotal)}`,
      );
      total += lineTotal;
    }
  });
  orderSummaryField.value = summary.join("\n");
  grandTotalLabel.textContent = money(total);
  estimatedTotalField.value = total.toFixed(2);
}
function addOrderLine(selectedName = "") {
  const line = document.createElement("div");
  line.className = "order-line";
  line.innerHTML = `<label class="order-dish-label">Dish<select class="order-dish-select" required><option value="">Choose a dish</option></select></label><div class="order-price-block"><span>Unit price</span><strong class="unit-price-value">Choose a dish</strong></div><label class="order-quantity-label">Quantity<input class="order-quantity" type="number" min="1" max="99" step="1" value="1" required></label><div class="order-line-total"><span>Line total</span><strong class="line-total-value">LKR 0.00</strong></div><button class="remove-order-line" type="button" aria-label="Remove this dish">×</button>`;
  const select = line.querySelector(".order-dish-select");
  let matchingValue = "";
  menuForOrder.forEach((category, categoryIndex) => {
    const group = document.createElement("optgroup");
    group.label = category.name;
    category.items.forEach((item, itemIndex) => {
      const option = document.createElement("option");
      option.value = `${categoryIndex}-${itemIndex}`;
      option.textContent = item.name;
      option.dataset.name = item.name;
      option.dataset.price = item.price;
      group.append(option);
      if (!matchingValue && selectedName && item.name === selectedName)
        matchingValue = option.value;
    });
    select.append(group);
  });
  if (matchingValue) select.value = matchingValue;
  select.addEventListener("change", recalculateOrder);
  line
    .querySelector(".order-quantity")
    .addEventListener("input", recalculateOrder);
  line.querySelector(".remove-order-line").addEventListener("click", () => {
    if (orderLines.children.length === 1) {
      select.value = "";
      line.querySelector(".order-quantity").value = 1;
    } else line.remove();
    recalculateOrder();
  });
  orderLines.append(line);
  recalculateOrder();
}
if (orderLines) {
  addOrderLine(preselectedItem);
  document
    .querySelector("#add-order-item")
    .addEventListener("click", () => addOrderLine());
}
// MESSENGER ORDER FORM: Copy the prepared order and open the official restaurant Messenger page.
const messengerOrderForm = document.querySelector("#messenger-order-form");
if (messengerOrderForm) {
  const preparedOrder = document.querySelector("#prepared-order");
  const result = document.querySelector("#messenger-result");
  const copyStatus = document.querySelector("#copy-status");
  messengerOrderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!messengerOrderForm.reportValidity()) return;
    const formData = new FormData(messengerOrderForm);
    preparedOrder.value = `Hello Spice Trail, I’d like to place an order.\nName: ${formData.get("name")}\nPhone: ${formData.get("phone")}\nBranch: ${formData.get("branch")}\nOrder type: ${formData.get("orderType")}\nItems:\n${formData.get("items")}\nEstimated item total: ${money(formData.get("estimatedTotal"))}\nNotes: ${formData.get("notes") || "None"}`;
    result.hidden = false;
    window.open("https://m.me/Spicetrailrestaurant", "_blank", "noopener");
    try {
      await navigator.clipboard.writeText(preparedOrder.value);
      copyStatus.textContent =
        "Order message copied. Paste it into Messenger to send.";
    } catch {
      copyStatus.textContent =
        "Copy the message below, then paste it into Messenger to send.";
    }
  });
  document.querySelector("#copy-order").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(preparedOrder.value);
      copyStatus.textContent = "Copied. Open Messenger and paste your order.";
    } catch {
      preparedOrder.focus();
      preparedOrder.select();
      copyStatus.textContent =
        "Message selected. Copy it and paste into Messenger.";
    }
  });
}
