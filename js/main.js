/* =========================================================
   ShopBloomie.pk - shared logic (cart, wishlist, header,
   footer, search, toasts, reveal animations)
   Everything is exposed on the global `SB` namespace so that
   every page can call it safely.
   ========================================================= */

const SB = (window.SB = window.SB || {});

/* ---------- Storage helpers ---------- */
SB.read = function (key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
};
SB.write = function (key, value) {
  localStorage.setItem(key, JSON.stringify(value));
};

/* ---------- Cart ---------- */
SB.all = function () {
  return SB.read("sb_cart", []);
};
SB.count = function () {
  return SB.all().reduce((n, i) => n + i.qty, 0);
};
SB.add = function (id, qty = 1) {
  const cart = SB.all();
  const found = cart.find((i) => i.id === id);
  if (found) found.qty += qty;
  else cart.push({ id, qty });
  SB.write("sb_cart", cart);
  SB.updateCounts();
};
SB.update = function (id, qty) {
  const cart = SB.all().map((i) => (i.id === id ? { ...i, qty } : i));
  SB.write("sb_cart", cart.filter((i) => i.qty > 0));
  SB.updateCounts();
};
SB.remove = function (id) {
  SB.write("sb_cart", SB.all().filter((i) => i.id !== id));
  SB.updateCounts();
};
SB.clear = function () {
  SB.write("sb_cart", []);
  SB.updateCounts();
};

/* ---------- Wishlist ---------- */
SB.wish = function () {
  return SB.read("sb_wish", []);
};
SB.has = function (id) {
  return SB.wish().includes(id);
};
SB.toggle = function (id) {
  const list = SB.wish();
  if (list.includes(id)) {
    SB.write("sb_wish", list.filter((x) => x !== id));
    SB.toast("Removed from wishlist");
    return false;
  }
  list.push(id);
  SB.write("sb_wish", list);
  SB.toast("Saved to wishlist ♥");
  SB.updateCounts();
  return true;
};

/* ---------- Toast notifications ---------- */
SB.toast = function (message) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2600);
};

/* ---------- Logo ----------
   Every call gets its own gradient IDs so several logos on the
   same page never clash with each other. */
SB.logoHTML = function () {
  const uid = "sb" + Math.random().toString(36).slice(2, 8);
  return `
  <a href="index.html" class="logo" aria-label="ShopBloomie.pk home">
    <span class="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="46" height="46">
        <defs>
          <linearGradient id="${uid}Petal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ff8fb8"/>
            <stop offset="1" stop-color="#b59cff"/>
          </linearGradient>
          <linearGradient id="${uid}Core" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffd86b"/>
            <stop offset="1" stop-color="#ff9e5e"/>
          </linearGradient>
        </defs>
        <g fill="url(#${uid}Petal)">
          <ellipse cx="32" cy="16" rx="8" ry="13"/>
          <ellipse cx="32" cy="48" rx="8" ry="13"/>
          <ellipse cx="16" cy="32" rx="13" ry="8"/>
          <ellipse cx="48" cy="32" rx="13" ry="8"/>
          <ellipse cx="21" cy="21" rx="8" ry="12" transform="rotate(-45 21 21)"/>
          <ellipse cx="43" cy="21" rx="8" ry="12" transform="rotate(45 43 21)"/>
          <ellipse cx="21" cy="43" rx="8" ry="12" transform="rotate(45 21 43)"/>
          <ellipse cx="43" cy="43" rx="8" ry="12" transform="rotate(-45 43 43)"/>
        </g>
        <circle cx="32" cy="32" r="8" fill="url(#${uid}Core)"/>
        <circle cx="29.5" cy="29.5" r="2" fill="#fff" opacity=".7"/>
      </svg>
      <span class="logo-sparkle" aria-hidden="true">✦</span>
    </span>
    <span class="logo-word">
      <span class="logo-name">Shop<span class="logo-accent">Bloomie</span><span class="logo-tld">.pk</span></span>
      <span class="logo-tag">Little Things, Big Smiles!</span>
    </span>
  </a>`;
};

/* ---------- Header ---------- */
SB.isHome = function () {
  const p = location.pathname.split("/").pop();
  return p === "" || p === "index.html";
};

SB.headerHTML = function () {
  const home = SB.isHome();
  return `
  <div class="announce">🎁 Free delivery on orders above Rs. 2,000 · Cash on Delivery available</div>
  <header class="site-header">
    <div class="container header-inner">
      ${SB.logoHTML()}
      <nav class="main-nav" aria-label="Main navigation">
        <a href="index.html" class="${home ? "active" : ""}">Home</a>
        <a href="category.html">Shop</a>
        <a href="category.html?cat=personalized-gift-boxes">Gift Boxes</a>
        <a href="category.html">Offers</a>
        <a href="account.html">Account</a>
      </nav>
      <div class="header-actions">
        <div class="search">
          <input id="searchInput" type="search" placeholder="Search gifts, toys, beauty..." autocomplete="off" aria-label="Search products" />
          <div id="searchSuggest" class="search-suggest" role="listbox"></div>
        </div>
        <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">♥<span class="badge" data-count="wish">0</span></a>
        <a href="cart.html" class="icon-btn" aria-label="Cart">🛍<span class="badge" data-count="cart">0</span></a>
      </div>
    </div>
  </header>`;
};

/* ---------- Footer ---------- */
SB.footerHTML = function () {
  return `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        ${SB.logoHTML()}
        <p>Gifts, toys, beauty and more, delivered across Pakistan with love.</p>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="category.html">Personalized Gifts</a>
        <a href="category.html">Toys &amp; Games</a>
        <a href="category.html">Beauty</a>
      </div>
      <div>
        <h4>Help</h4>
        <a href="account.html">My Account</a>
        <a href="cart.html">Cart</a>
        <a href="wishlist.html">Wishlist</a>
      </div>
      <div>
        <h4>Contact</h4>
        <p>WhatsApp: +92 300 0000000</p>
        <p>Mon–Sat, 10am – 8pm</p>
      </div>
    </div>
    <div class="container footer-bottom">© ${new Date().getFullYear()} ShopBloomie.pk · All rights reserved</div>
  </footer>`;
};

/* ---------- Search ---------- */
SB.setupSearch = function () {
  const input = document.getElementById("searchInput");
  const box = document.getElementById("searchSuggest");
  if (!input || !box || typeof PRODUCTS === "undefined") return;

  const render = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      box.classList.remove("open");
      return;
    }
    const hits = PRODUCTS.filter((p) =>
      (p.name + " " + p.category).toLowerCase().includes(q)
    ).slice(0, 6);
    box.innerHTML = hits.length
      ? hits
          .map(
            (p) => `
        <a class="suggest-item" href="product.html?id=${p.id}">
          <img src="${SB.img(p.image, 80)}" alt="" />
          <span>${p.name}<small>${SB.formatPKR(p.price)}</small></span>
        </a>`
          )
          .join("")
      : `<div class="suggest-empty">No products match "${input.value}"</div>`;
    box.classList.add("open");
  };

  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) box.classList.remove("open");
  });
};

/* ---------- Badges ---------- */
SB.updateCounts = function () {
  const cartBadge = document.querySelector('[data-count="cart"]');
  const wishBadge = document.querySelector('[data-count="wish"]');
  if (cartBadge) cartBadge.textContent = SB.count();
  if (wishBadge) wishBadge.textContent = SB.wish().length;
};

/* ---------- Reveal on scroll ---------- */
SB.setupReveal = function () {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
};

/* ---------- Product card ---------- */
SB.productCard = function (p) {
  const fav = SB.has(p.id);
  return `
  <article class="product-card reveal">
    <a href="product.html?id=${p.id}" class="product-img">
      <img src="${SB.img(p.image, 500)}" alt="${p.name}" loading="lazy" />
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
    </a>
    <div class="product-body">
      <span class="cat-label">${p.category}</span>
      <a href="product.html?id=${p.id}" class="product-name">${p.name}</a>
      <div class="stars">★★★★★ <small>(${p.reviews})</small></div>
      <div class="price-row">
        <span class="price">${SB.formatPKR(p.price)}</span>
        <button class="wish-btn ${fav ? "on" : ""}" onclick="SB.toggle(${p.id}); this.classList.toggle('on')" aria-label="Wishlist">♥</button>
      </div>
      <button class="btn btn-block" onclick="SB.add(${p.id}); SB.toast('Added to cart ✓')">Add to Cart</button>
    </div>
  </article>`;
};

/* ---------- Current user (demo, localStorage) ---------- */
SB.user = function () {
  return SB.read("sb_user", null);
};

/* ---------- Mount shared header/footer and wire up behaviour ---------- */
SB.mountChrome = function () {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.innerHTML = SB.headerHTML();
  if (f) f.innerHTML = SB.footerHTML();
  SB.setupSearch();
  SB.updateCounts();
  SB.setupReveal();
};

document.addEventListener("DOMContentLoaded", SB.mountChrome);