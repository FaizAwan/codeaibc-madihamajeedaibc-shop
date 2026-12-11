/* ShopBloomie.pk shared behaviour: header, footer, search, cart, wishlist, toasts */
(function () {
  const KEYS = {
    cart: "sb_cart",
    wishlist: "sb_wishlist",
    user: "sb_user",
    news: "sb_newsletter"
  };

  /* ---------- storage helpers ---------- */
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  /* ---------- cart ---------- */
  const Cart = {
    all: () => read(KEYS.cart, []),
    count() { return this.all().reduce((n, i) => n + i.qty, 0); },
    add(item) {
      const cart = this.all();
      const found = cart.find((i) => i.key === item.key);
      if (found) found.qty += item.qty;
      else cart.push(item);
      write(KEYS.cart, cart);
      SB.updateCounts();
    },
    update(key, qty) {
      const cart = this.all().map((i) => (i.key === key ? { ...i, qty } : i)).filter((i) => i.qty > 0);
      write(KEYS.cart, cart);
      SB.updateCounts();
    },
    remove(key) {
      write(KEYS.cart, this.all().filter((i) => i.key !== key));
      SB.updateCounts();
    },
    clear() { write(KEYS.cart, []); SB.updateCounts(); }
  };

  /* ---------- wishlist ---------- */
  const Wishlist = {
    all: () => read(KEYS.wishlist, []),
    has(id) { return this.all().includes(id); },
    toggle(id) {
      let list = this.all();
      const added = !list.includes(id);
      list = added ? [...list, id] : list.filter((x) => x !== id);
      write(KEYS.wishlist, list);
      SB.updateCounts();
      return added;
    }
  };

  /* ---------- toast ---------- */
  function toast(message) {
    let wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    wrap.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  /* ---------- header & footer markup ---------- */
  const isHome = () => /(^|\/)index\.html$|\/$/.test(location.pathname);

  function headerHTML() {
    const base = isHome() ? "" : "../";
    return `
    <div class="announce">✨ Free Delivery on Orders Above Rs. 3,000 ✨</div>
    <header class="site-header">
      <div class="container header-inner">
        <a class="logo" href="${base}index.html" aria-label="ShopBloomie home">
          <span class="logo-mark">🌸</span>
          <span class="logo-text">Shop<span>Bloomie</span>.pk</span>
        </a>
        <nav class="main-nav" aria-label="Main">
          <a href="${base}category.html?cat=handmade-keychains">Keychains</a>
          <a href="${base}category.html?cat=flower-bouquets">Bouquets</a>
          <a href="${base}category.html?cat=customized-gifts">Custom Gifts</a>
          <a href="${base}category.html?cat=gift-hampers">Hampers</a>
          <a href="${base}category.html?cat=cute-accessories">Accessories</a>
        </nav>
        <div class="header-actions">
          <div class="search" role="search">
            <input id="searchInput" type="search" placeholder="Search keychains, bouquets…" autocomplete="off" aria-label="Search products">
            <div class="search-suggest" id="searchSuggest"></div>
          </div>
          <a class="icon-btn" href="${base}wishlist.html" aria-label="Wishlist">♡<span class="badge" data-count="wishlist">0</span></a>
          <a class="icon-btn" href="${base}cart.html" aria-label="Cart">🛍<span class="badge" data-count="cart">0</span></a>
          <a class="icon-btn" href="${base}account.html" aria-label="Account">👤</a>
        </div>
      </div>
    </header>`;
  }

  function footerHTML() {
    const base = isHome() ? "" : "../";
    return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="logo" href="${base}index.html"><span class="logo-mark">🌸</span><span class="logo-text">Shop<span>Bloomie</span>.pk</span></a>
          <p class="muted">Little Things, Big Smiles! Handmade gifts crafted with love across Pakistan.</p>
          <p class="muted small">📍 Lahore, Pakistan · 📞 0300-0000000</p>
        </div>
        <div>
          <h4>Shop</h4>
          <a href="${base}category.html?cat=handmade-keychains">Keychains</a>
          <a href="${base}category.html?cat=flower-bouquets">Bouquets</a>
          <a href="${base}category.html?cat=customized-gifts">Customized Gifts</a>
          <a href="${base}category.html?cat=gift-hampers">Gift Hampers</a>
        </div>
        <div>
          <h4>Help</h4>
          <a href="${base}account.html">My Account</a>
          <a href="${base}cart.html">Cart</a>
          <a href="${base}wishlist.html">Wishlist</a>
          <a href="#">Delivery Info</a>
        </div>
        <div>
          <h4>Follow</h4>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">WhatsApp Orders</a>
        </div>
      </div>
      <div class="footer-bottom">© ${new Date().getFullYear()} ShopBloomie.pk · Made with 💗 in Pakistan</div>
    </footer>`;
  }

  /* ---------- search ---------- */
  function setupSearch() {
    const input = document.getElementById("searchInput");
    const box = document.getElementById("searchSuggest");
    if (!input || !box) return;
    const base = isHome() ? "" : "../";

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { box.classList.remove("open"); box.innerHTML = ""; return; }
      const hits = SB_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q))
      ).slice(0, 6);
      box.innerHTML = hits.length
        ? hits.map((p) => `<a href="${base}product.html?id=${p.id}"><img src="${p.images[0]}" alt=""><span>${p.name}<small>${SB_formatPKR(p.price)}</small></span></a>`).join("")
        : `<div class="empty-suggest">No matches for "${q}" 🌷</div>`;
      box.classList.add("open");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        location.href = `${base}category.html?q=${encodeURIComponent(input.value.trim())}`;
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search")) box.classList.remove("open");
    });
  }

  /* ---------- counts ---------- */
  function updateCounts() {
    const set = (name, n) => document.querySelectorAll(`[data-count="${name}"]`).forEach((el) => (el.textContent = n));
    set("cart", Cart.count());
    set("wishlist", Wishlist.all().length);
  }

  /* ---------- reveal on scroll ---------- */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- product card (shared by every listing) ---------- */
  function productCard(p) {
    const base = isHome() ? "" : "../";
    const wished = Wishlist.has(p.id);
    const badge = p.badges[0] ? `<span class="pill">${p.badges[0]}</span>` : "";
    return `
    <article class="product-card reveal">
      <a class="product-media" href="${base}product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        ${badge}
        <span class="off-tag">-${p.discountPercent}%</span>
      </a>
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wished ? "♥" : "♡"}</button>
      <div class="product-body">
        <a href="${base}product.html?id=${p.id}" class="product-name">${p.name}</a>
        <div class="price-row">
          <span class="price">${SB_formatPKR(p.price)}</span>
          <span class="old-price">${SB_formatPKR(p.oldPrice)}</span>
        </div>
        <div class="stars">★ ${p.rating.toFixed(1)}</div>
      </div>
    </article>`;
  }

  /* wishlist buttons inside product cards (event delegation) */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wish]");
    if (!btn) return;
    const added = Wishlist.toggle(btn.dataset.wish);
    btn.classList.toggle("active", added);
    btn.textContent = added ? "♥" : "♡";
    toast(added ? "Added to wishlist 💗" : "Removed from wishlist");
  });

  /* ---------- public API ---------- */
  window.SB = {
    KEYS, read, write, Cart, Wishlist, toast, productCard, updateCounts, setupReveal,
    user: () => read(KEYS.user, null),
    mountChrome() {
      document.body.insertAdjacentHTML("afterbegin", headerHTML());
      document.body.insertAdjacentHTML("beforeend", footerHTML());
      setupSearch();
      updateCounts();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    SB.mountChrome();
    setupReveal();
  });
})();