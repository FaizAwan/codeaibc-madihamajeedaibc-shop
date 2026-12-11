// Renders categories and products on the home page.
// Uses data.js helpers (img, formatPKR, getProduct) and CATEGORIES / PRODUCTS.

// Escape text before putting it into HTML templates, to prevent injection.
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Build the HTML for one category card. Links to category.html?cat=<id>.
function categoryCard(cat) {
  return (
    '<a class="cat-card reveal in" href="category.html?cat=' + encodeURIComponent(cat.id) + '">' +
      '<img src="' + esc(img(cat.image)) + '" alt="' + esc(cat.name) + '" ' +
        'onerror="this.onerror=null;this.src=\'images/placeholder.jpg\';" />' +
      '<span class="cat-label">' + esc(cat.name) + '</span>' +
    '</a>'
  );
}

// Build the HTML for one product card.
function productCard(p) {
  return (
    '<div class="product-card reveal in" data-id="' + esc(p.id) + '">' +
      '<img class="product-img" src="' + esc(img(p.image)) + '" alt="' + esc(p.name) + '" ' +
        'onerror="this.onerror=null;this.src=\'images/placeholder.jpg\';" />' +
      '<span class="tag">' + esc(p.tag) + '</span>' +
      '<div class="product-body">' +
        '<h3 class="product-name">' + esc(p.name) + '</h3>' +
        '<div class="stars">' + "★".repeat(p.rating) + "☆".repeat(5 - p.rating) + '</div>' +
        '<div class="price-row"><span class="price">' + esc(formatPKR(p.price)) + '</span></div>' +
        '<button class="btn btn-block" data-id="' + esc(p.id) + '">Add to cart</button>' +
      '</div>' +
    '</div>'
  );
}

// Show feedback when "Add to cart" is clicked.
// NOTE: this only logs to the console. It is not a real cart yet.
function handleProductClick(id) {
  const product = getProduct(id);
  if (product) {
    console.log("Add to cart (demo only):", product.name);
  }
}

// Render both grids into the page.
function render() {
  const catGrid = document.getElementById("categoryGrid");
  const prodGrid = document.getElementById("productGrid");

  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(categoryCard).join("");
  }
  if (prodGrid) {
    prodGrid.innerHTML = PRODUCTS.map(productCard).join("");

    // Event delegation: one listener handles every "Add to cart" button.
    prodGrid.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-id]");
      if (btn) {
        handleProductClick(btn.getAttribute("data-id"));
      }
    });
  }
}

render();