// Renders the category and product grids. Requires js/data.js.

// Returns the container with the given id, creating it inside <main> if missing.
function ensureContainer(id, className) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("div");
    el.id = id;
    el.className = className;
    const main = document.querySelector("main") || document.body;
    main.appendChild(el);
  }
  return el;
}

// Builds the HTML for one category card.
function categoryCard(cat) {
  return `
    <a class="cat-card reveal in" href="category.html?cat=${cat.slug}">
      <img src="${img(cat.image)}" alt="${cat.name}">
      <span class="cat-label">${cat.name}</span>
    </a>`;
}

// Builds the HTML for one product card.
function productCard(p) {
  const stars = "★".repeat(p.rating) + "☆".repeat(5 - p.rating);
  return `
    <article class="product-card reveal in">
      <div class="product-img">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        <img src="${img(p.image)}" alt="${p.name}">
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <div class="stars">${stars}</div>
        <div class="price-row">
          <span class="price">${formatPKR(p.price)}</span>
        </div>
        <button class="btn btn-block" data-id="${p.id}">Add to cart</button>
      </div>
    </article>`;
}

// Draws both grids on the page.
function render() {
  const catGrid = ensureContainer("categoryGrid", "cat-grid");
  const prodGrid = ensureContainer("productGrid", "product-grid");
  catGrid.innerHTML = CATEGORIES.map(categoryCard).join("");
  prodGrid.innerHTML = PRODUCTS.map(productCard).join("");
}

// Handles a click on an "Add to cart" button.
function handleProductClick(id) {
  const product = getProduct(id);
  if (product) {
    console.log("Added to cart:", product.name);
  }
}

// Wire up the page once the DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
  render();
  document.getElementById("productGrid").addEventListener("click", e => {
    const btn = e.target.closest("[data-id]");
    if (btn) handleProductClick(btn.dataset.id);
  });
});