/* ============================================================
   js/main.js
   Renders the category and product grids on index.html.
   Requires js/data.js to be loaded first (provides window.SB).
   ============================================================ */

(function () {
  "use strict";

  const SB = window.SB;

  /* Make sure the grid containers exist, creating them if missing. */
  function ensureContainer(id, parentSelector) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("div");
      el.id = id;
      const parent =
        document.querySelector(parentSelector) || document.querySelector("main") || document.body;
      parent.appendChild(el);
    }
    return el;
  }

  /* Render one category card (uses .cat-card and .cat-label). */
  function categoryCard(c) {
    /* NOTE: category.html is a PLACEHOLDER link; the page is not created yet. */
    const href = "category.html?cat=" + encodeURIComponent(c.slug);
    return `
      <a class="cat-card reveal in" href="${href}" style="background:${c.color}">
        <img src="${SB.img(c.image)}" alt="${c.name}" loading="lazy"
             onerror="this.style.display='none'">
        <span class="cat-label">${c.name}</span>
      </a>`;
  }

  /* Render one product card (uses .product-card and friends). */
  function productCard(p) {
    const stars = "★".repeat(Math.round(p.rating)) + "☆".repeat(5 - Math.round(p.rating));
    return `
      <article class="product-card reveal in">
        <div class="product-img">
          <img src="${SB.img(p.image)}" alt="${p.name}" loading="lazy"
               onerror="this.style.display='none'">
        </div>
        <div class="product-body">
          <span class="tag">${p.tag}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="stars" aria-label="Rated ${p.rating} out of 5">${stars}</div>
          <div class="price-row">
            <span class="price">${SB.formatPKR(p.price)}</span>
          </div>
          <button class="btn btn-block" data-id="${p.id}">Add to cart</button>
        </div>
      </article>`;
  }

  /* Main render: fills the category and product grids. */
  function render() {
    const catGrid = ensureContainer("categoryGrid", "main");
    const prodGrid = ensureContainer("productGrid", "main");

    catGrid.className = "cat-grid";
    catGrid.innerHTML = SB.CATEGORIES.map(categoryCard).join("");

    prodGrid.className = "product-grid";
    prodGrid.innerHTML = SB.PRODUCTS.map(productCard).join("");
  }

  /* Event delegation: one listener on #productGrid handles every [data-id] button. */
  function handleProductClick(event) {
    const btn = event.target.closest("[data-id]");
    if (!btn) return;
    const product = SB.getProduct(btn.dataset.id);
    if (!product) return;
    btn.textContent = "Added ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Add to cart";
      btn.disabled = false;
    }, 1200);
    console.log("Added to cart:", product.name);
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    const prodGrid = document.getElementById("productGrid");
    if (prodGrid) prodGrid.addEventListener("click", handleProductClick);
  });
})();